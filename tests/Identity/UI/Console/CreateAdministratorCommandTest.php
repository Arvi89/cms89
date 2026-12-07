<?php

declare(strict_types=1);

namespace App\Tests\Identity\UI\Console;

use Cms89\Cms\Identity\Application\PasswordHasher;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use Symfony\Bundle\FrameworkBundle\Console\Application;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Tester\CommandTester;

final class CreateAdministratorCommandTest extends KernelTestCase
{
    private UserRepository&MockObject $users;
    private PasswordHasher&MockObject $hasher;
    private CommandTester $command;

    protected function setUp(): void
    {
        $kernel = self::bootKernel();
        $this->users = $this->createMock(UserRepository::class);
        $this->hasher = $this->createMock(PasswordHasher::class);
        self::getContainer()->set(UserRepository::class, $this->users);
        self::getContainer()->set(PasswordHasher::class, $this->hasher);
        $this->command = new CommandTester((new Application($kernel))->find('cms89:admin:create'));
    }

    #[DataProvider('validPasswords')]
    public function testCreatesAdministratorWithConfirmedPassword(string $password, string $lineEnding = ''): void
    {
        $this->users->expects(self::once())->method('findByEmail')->with('admin@example.test')->willReturn(null);
        $this->hasher->expects(self::once())->method('hash')->with($password)->willReturn('hashed-password');
        $this->users->expects(self::once())->method('save')->with(self::callback(static function (User $user): bool {
            self::assertSame('admin@example.test', $user->getEmail());
            self::assertSame('hashed-password', $user->getPasswordHash());
            self::assertSame(['ROLE_ADMIN'], $user->getRoles());
            self::assertSame('Admin', $user->getDisplayName());
            self::assertSame('admin', $user->getUsername());

            return true;
        }));
        $this->command->setInputs([$password.$lineEnding, $password.$lineEnding]);

        self::assertSame(Command::SUCCESS, $this->command->execute(['email' => 'admin@example.test'], ['interactive' => true]));
        self::assertStringContainsString('Administrator created.', $this->command->getDisplay());
        self::assertStringNotContainsString($password, $this->command->getDisplay());
    }

    public function testNamesTheAdministratorAfterTheEmailAndAvoidsTakenUsernames(): void
    {
        $this->users->method('findByEmail')->willReturn(null);
        $this->users->method('findByUsername')->willReturnCallback(static fn (string $username): ?User => 'jane-doe' === $username ? new User('taken@example.test', 'hash', username: 'jane-doe') : null);
        $this->hasher->expects(self::exactly(2))->method('hash')->willReturn('hashed-password');
        $saved = [];
        $this->users->expects(self::exactly(2))->method('save')->willReturnCallback(static function (User $user) use (&$saved): void {
            $saved[] = [$user->getDisplayName(), $user->getUsername()];
        });

        foreach (['Jane.Doe@example.test', 'site.editor@example.test'] as $email) {
            $this->command->setInputs(['test-password-123', 'test-password-123']);
            self::assertSame(Command::SUCCESS, $this->command->execute(['email' => $email], ['interactive' => true]));
        }

        self::assertSame('Jane Doe', $saved[0][0]);
        self::assertMatchesRegularExpression('/\Auser-[a-f0-9]{32}\z/', $saved[0][1]);
        self::assertSame(['Site Editor', 'site-editor'], $saved[1]);
    }

    public static function validPasswords(): iterable
    {
        yield 'ordinary password' => ['test-password-123'];
        yield 'leading and trailing spaces' => [' test-password-123 '];
        yield 'leading and trailing tabs' => ["\ttest-password-123\t"];
        yield 'minimum length' => [str_repeat('a', 12)];
        yield 'maximum bytes' => [str_repeat('a', 72)];
        yield 'CRLF terminal input' => [' test-password-123 ', "\r"];
    }

    public function testAbortsWhenTheTerminalCannotHideInput(): void
    {
        if ('\\' === DIRECTORY_SEPARATOR || !function_exists('proc_open')) {
            self::markTestSkipped('A Unix pseudo-terminal is required.');
        }
        $this->expectNoCreation();
        $script = <<<'PHP'
require 'vendor/autoload.php';
$users = new class implements \Cms89\Cms\Identity\Domain\UserRepository {
    public function find(string $id): ?\Cms89\Cms\Identity\Domain\User
    {
        throw new \LogicException('Creation must not be reached.');
    }
    public function all(): array
    {
        throw new \LogicException('Creation must not be reached.');
    }
    public function refresh(\Cms89\Cms\Identity\Domain\User $user): void
    {
        throw new \LogicException('Creation must not be reached.');
    }
    public function findByEmail(string $email): ?\Cms89\Cms\Identity\Domain\User
    {
        throw new \LogicException('Creation must not be reached.');
    }
    public function findByUsername(string $username): ?\Cms89\Cms\Identity\Domain\User
    {
        throw new \LogicException('Creation must not be reached.');
    }
    public function save(\Cms89\Cms\Identity\Domain\User $user): void
    {
        throw new \LogicException('Creation must not be reached.');
    }
};
$hasher = new class implements \Cms89\Cms\Identity\Application\PasswordHasher {
    public function hash(string $password): string
    {
        throw new \LogicException('Hashing must not be reached.');
    }
};
\Symfony\Component\Console\Helper\QuestionHelper::disableStty();
$command = new \Cms89\Cms\Identity\UI\Console\CreateAdministratorCommand(new \Cms89\Cms\Identity\Application\CreateAdministrator($users, $hasher));
try {
    $command->run(new \Symfony\Component\Console\Input\ArrayInput(['email' => 'admin@example.test']), new \Symfony\Component\Console\Output\ConsoleOutput());
} catch (\Symfony\Component\Console\Exception\RuntimeException $e) {
    fwrite(STDERR, $e->getMessage());
    exit(23);
}
PHP;
        $process = proc_open([PHP_BINARY, '-r', $script], [
            0 => ['pty'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w'],
        ], $pipes, self::getContainer()->getParameter('kernel.project_dir'));
        self::assertIsResource($process);
        try {
            // If visible fallback is accidentally enabled, it receives complete input
            // and fails by reaching the forbidden creation service instead of hanging.
            fwrite($pipes[0], "test-password-123\ntest-password-123\n");
            stream_set_blocking($pipes[1], false);
            stream_set_blocking($pipes[2], false);
            $deadline = microtime(true) + 5;
            do {
                $status = proc_get_status($process);
                if (!$status['running']) {
                    break;
                }
                usleep(10000);
            } while (microtime(true) < $deadline);
            self::assertFalse($status['running'], 'The command must abort instead of requesting visible input.');
            self::assertSame(23, $status['exitcode'], stream_get_contents($pipes[2]));
        } finally {
            if (proc_get_status($process)['running']) {
                proc_terminate($process);
            }
            foreach ($pipes as $pipe) {
                fclose($pipe);
            }
            proc_close($process);
        }
    }

    public function testRejectsNonInteractiveExecution(): void
    {
        $this->expectNoCreation();

        self::assertSame(Command::INVALID, $this->command->execute(['email' => 'admin@example.test'], ['interactive' => false]));
        self::assertStringContainsString('Run this command interactively to enter a hidden password.', $this->command->getDisplay());
        self::assertStringNotContainsString('Repeat password', $this->command->getDisplay());
    }

    #[DataProvider('unconfirmedPasswords')]
    public function testRejectsUnconfirmedPasswords(string $password, string $confirmation): void
    {
        $this->expectNoCreation();
        $this->command->setInputs([$password, $confirmation]);

        self::assertSame(Command::INVALID, $this->command->execute(['email' => 'admin@example.test'], ['interactive' => true]));
        self::assertStringContainsString('Passwords must match.', $this->command->getDisplay());
        self::assertStringNotContainsString('Administrator created.', $this->command->getDisplay());
    }

    public static function unconfirmedPasswords(): iterable
    {
        yield 'different passwords' => ['test-password-123', 'another-password-123'];
        yield 'empty password' => ['', 'test-password-123'];
        yield 'empty confirmation' => ['test-password-123', ''];
        yield 'both empty' => ['', ''];
        yield 'trailing space differs' => ['test-password-123 ', 'test-password-123'];
        yield 'leading space differs' => [' test-password-123', 'test-password-123'];
    }

    #[DataProvider('invalidPasswords')]
    public function testDisplaysPasswordValidationErrors(string $password): void
    {
        $this->expectNoCreation();
        $this->command->setInputs([$password, $password]);

        self::assertSame(Command::INVALID, $this->command->execute(['email' => 'admin@example.test'], ['interactive' => true]));
        self::assertStringContainsString('Use at least 12 characters and at most 72 bytes', $this->command->getDisplay());
        self::assertStringNotContainsString('Administrator created.', $this->command->getDisplay());
    }

    public static function invalidPasswords(): iterable
    {
        yield 'too few characters' => ['short'];
        yield 'too many bytes' => [str_repeat('a', 73)];
        yield 'multibyte characters still count as characters' => [str_repeat('é', 11)];
        yield 'multibyte passwords are limited by bytes' => [str_repeat('é', 37)];
    }

    public function testDisplaysDuplicateEmailError(): void
    {
        $this->users->expects(self::once())->method('findByEmail')->with('admin@example.test')->willReturn(new User('admin@example.test', 'existing-hash'));
        $this->users->expects(self::never())->method('save');
        $this->hasher->expects(self::never())->method('hash');
        $this->command->setInputs(['test-password-123', 'test-password-123']);

        self::assertSame(Command::INVALID, $this->command->execute(['email' => 'admin@example.test'], ['interactive' => true]));
        self::assertStringContainsString('An account already uses this email.', $this->command->getDisplay());
        self::assertStringNotContainsString('Administrator created.', $this->command->getDisplay());
    }

    public function testDisplaysInvalidEmailError(): void
    {
        $this->users->expects(self::once())->method('findByEmail')->with('invalid-email')->willReturn(null);
        $this->users->expects(self::never())->method('save');
        $this->hasher->expects(self::once())->method('hash')->with('test-password-123')->willReturn('hashed-password');
        $this->command->setInputs(['test-password-123', 'test-password-123']);

        self::assertSame(Command::INVALID, $this->command->execute(['email' => 'invalid-email'], ['interactive' => true]));
        self::assertStringContainsString('Enter a valid email address of up to 180 characters.', $this->command->getDisplay());
        self::assertStringNotContainsString('Administrator created.', $this->command->getDisplay());
    }

    private function expectNoCreation(): void
    {
        $this->users->expects(self::never())->method('findByEmail');
        $this->users->expects(self::never())->method('save');
        $this->hasher->expects(self::never())->method('hash');
    }
}
