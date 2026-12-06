<?php

declare(strict_types=1);

namespace App\Tests\Identity\Application;

use App\Identity\Application\ManageUsers;
use App\Identity\Application\PasswordHasher;
use App\Identity\Application\UserConflict;
use App\Identity\Application\UserNotFound;
use App\Identity\Domain\User;
use App\Identity\Domain\UserRepository;
use App\Identity\Infrastructure\Persistence\DoctrineUserRepository;
use App\Shared\Error\UserFacingError;
use Doctrine\DBAL\DriverManager;
use Doctrine\ORM\EntityManager;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\InMemoryStore;

final class ManageUsersTest extends KernelTestCase
{
    private string $database;
    private EntityManager $em;
    private UserRepository $repository;
    private ManageUsers $users;
    private LockFactory $locks;
    private string $adminId;

    protected function setUp(): void
    {
        self::bootKernel();
        $database = tempnam(sys_get_temp_dir(), 'cms89-users-');
        if (false === $database) {
            throw new \RuntimeException('Cannot create an isolated test database.');
        }
        $this->database = $database;
        $this->em = new EntityManager(
            DriverManager::getConnection(['driver' => 'pdo_sqlite', 'path' => $database]),
            self::getContainer()->get(EntityManagerInterface::class)->getConfiguration(),
        );
        (new SchemaTool($this->em))->createSchema($this->em->getMetadataFactory()->getAllMetadata());
        $this->repository = new DoctrineUserRepository($this->em);
        $this->locks = new LockFactory(new InMemoryStore());
        $this->users = new ManageUsers($this->repository, self::getContainer()->get(PasswordHasher::class), $this->locks);
        $this->adminId = $this->users->create('admin@example.test', 'test-password-123', 'admin')->id;
    }

    protected function tearDown(): void
    {
        if (isset($this->em)) {
            $this->em->close();
            $this->em->getConnection()->close();
        }
        if (isset($this->database)) {
            unlink($this->database);
        }
        parent::tearDown();
    }

    public function testCreatesNormalizedUsersAndExposesOnlySafeAccountFields(): void
    {
        $editor = $this->users->create(' EDITOR@example.test ', 'test-password-123', 'editor', username: ' EDITOR-Name_89 ');
        self::assertSame('editor@example.test', $editor->email);
        self::assertSame('editor-name_89', $editor->username);
        self::assertSame($editor->id, $this->repository->findByUsername(' EDITOR-NAME_89 ')?->getId());
        self::assertSame('editor', $editor->role);
        self::assertTrue($editor->active);
        self::assertSame(1, $editor->version);
        self::assertSame(['username', 'id', 'email', 'role', 'active', 'version', 'displayName', 'emailVerified'], array_keys(get_object_vars($editor)));
        self::assertSame(['admin@example.test', 'editor@example.test'], array_column($this->users->list(), 'email'));
        self::assertNotSame('test-password-123', $this->repository->find($editor->id)?->getPasswordHash());
        $this->em->clear();
        self::assertEquals($editor, $this->users->get($editor->id));
    }

    public function testAccountsWithoutChosenUsernamesGetDistinctPrivateDefaults(): void
    {
        $first = $this->users->get($this->adminId);
        $second = $this->users->create('other@example.test', 'test-password-123', 'user');
        self::assertSame('user-'.$first->id, $first->username);
        self::assertSame('user-'.$second->id, $second->username);
        self::assertNotSame($first->username, $second->username);
        self::assertStringNotContainsString('admin', $first->username);
    }

    #[DataProvider('invalidUsernames')]
    public function testInvalidUsernamesCannotCreateAnAccount(string $username): void
    {
        try {
            $this->users->create('invalid@example.test', 'test-password-123', 'user', username: $username);
            self::fail('Invalid usernames must be rejected.');
        } catch (UserFacingError $error) {
            self::assertStringContainsString('username', $error->getMessage());
        }
        self::assertNull($this->repository->findByEmail('invalid@example.test'));
    }

    public static function invalidUsernames(): iterable
    {
        yield 'too short' => ['ab'];
        yield 'too long' => [str_repeat('a', 41)];
        yield 'spaces' => ['two words'];
        yield 'email address' => ['reader@example.test'];
        yield 'leading hyphen' => ['-reader'];
        yield 'non-ASCII characters' => ['écrivain'];
    }

    public function testUsernameUniquenessIsCaseInsensitiveOnCreateAndAdminEdit(): void
    {
        $first = $this->users->create('first@example.test', 'test-password-123', 'user', username: 'First');
        $second = $this->users->create('second@example.test', 'test-password-123', 'user', username: 'Second');
        foreach ([
            fn () => $this->users->create('duplicate@example.test', 'test-password-123', 'user', username: ' FIRST '),
            fn () => $this->users->update($second->id, $second->email, 'user', true, null, 'admin@example.test', $second->version, username: ' FIRST '),
        ] as $attempt) {
            try {
                $attempt();
                self::fail('An existing username must not be reused.');
            } catch (UserFacingError $error) {
                self::assertStringContainsString('username', $error->getMessage());
            }
        }
        self::assertSame('first', $this->users->get($first->id)->username);
        self::assertSame('second', $this->users->get($second->id)->username);
        self::assertNull($this->repository->findByEmail('duplicate@example.test'));
        $updated = $this->users->update($second->id, $second->email, 'user', true, null, 'admin@example.test', $second->version, username: ' NEW-Name ');
        self::assertSame('new-name', $updated->username);
        self::assertSame(2, $updated->version);
        $this->em->clear();
        self::assertSame('new-name', $this->users->get($second->id)->username);
    }

    public function testDatabaseUniquenessRejectsAUsernameCollisionThatBypassesTheServiceCheck(): void
    {
        $this->users->create('first@example.test', 'test-password-123', 'user', username: 'reserved');
        $this->expectException(UserFacingError::class);
        $this->expectExceptionMessage('username');
        $this->repository->save(new User('second@example.test', 'test-hash', 'user', username: 'RESERVED'));
    }

    #[DataProvider('invalidAccounts')]
    public function testRejectsInvalidAccountCreation(string $email, string $password, string $role): void
    {
        $this->expectException(UserFacingError::class);
        $this->users->create($email, $password, $role);
    }

    public static function invalidAccounts(): iterable
    {
        yield 'invalid email' => ['wrong', 'test-password-123', 'editor'];
        yield 'unknown role' => ['new@example.test', 'test-password-123', 'superuser'];
        yield 'duplicate normalized email' => [' ADMIN@example.test ', 'test-password-123', 'editor'];
        yield 'short password' => ['new@example.test', 'short', 'editor'];
        yield 'long password' => ['new@example.test', str_repeat('x', 73), 'editor'];
        yield 'short multibyte password' => ['new@example.test', str_repeat('é', 11), 'editor'];
        yield 'long multibyte password' => ['new@example.test', str_repeat('é', 37), 'editor'];
    }

    public function testEditsPersistAndNullPasswordKeepsTheExistingHash(): void
    {
        $editor = $this->users->create('editor@example.test', 'test-password-123', 'editor');
        $originalHash = $this->repository->find($editor->id)?->getPasswordHash();
        $updated = $this->users->update($editor->id, ' NEW@example.test ', 'admin', false, null, 'admin@example.test', $editor->version);
        self::assertSame('new@example.test', $updated->email);
        self::assertSame('admin', $updated->role);
        self::assertFalse($updated->active);
        self::assertSame(2, $updated->version);
        self::assertSame($originalHash, $this->repository->find($editor->id)?->getPasswordHash());
        self::assertSame($editor->username, $updated->username);
        $this->em->clear();
        self::assertEquals($updated, $this->users->get($editor->id));
    }

    #[DataProvider('invalidEdits')]
    public function testRejectedEditsCannotLeakIntoAnUnrelatedSave(string $email, string $role, string $displayName): void
    {
        $editor = $this->users->create('editor@example.test', 'test-password-123', 'editor', 'Original name', 'original-name');
        $originalHash = $this->repository->find($editor->id)?->getPasswordHash();
        try {
            $this->users->update($editor->id, $email, $role, false, 'replacement-password-123', 'admin@example.test', $editor->version, $displayName, 'changed-username');
            self::fail('Invalid edits must be rejected without mutating the account.');
        } catch (UserFacingError) {
        }
        // Saving another account flushes every managed entity in this unit of work.
        $this->users->create('unrelated@example.test', 'test-password-123', 'user');
        $this->em->clear();
        self::assertEquals($editor, $this->users->get($editor->id));
        self::assertSame($originalHash, $this->repository->find($editor->id)?->getPasswordHash());
    }

    public static function invalidEdits(): iterable
    {
        yield 'display name with control characters' => ['new@example.test', 'admin', "Invalid\x01name"];
        yield 'invalid email' => ['invalid-email', 'admin', 'Changed name'];
        yield 'invalid role' => ['new@example.test', 'unknown-role', 'Changed name'];
    }

    #[DataProvider('selfLockouts')]
    public function testCannotRemoveYourOwnAdministratorAccess(string $role, bool $active): void
    {
        try {
            $this->users->update($this->adminId, 'admin@example.test', $role, $active, null, 'admin@example.test', 1);
            self::fail('Self-lockout must be rejected.');
        } catch (UserFacingError $exception) {
            self::assertStringContainsString('your own account', $exception->getMessage());
        }
        self::assertTrue($this->users->get($this->adminId)->active);
        self::assertSame('admin', $this->users->get($this->adminId)->role);
    }

    public static function selfLockouts(): iterable
    {
        yield 'deactivation' => ['admin', false];
        yield 'demotion' => ['editor', true];
    }

    public function testStaleEditsDoNotOverwriteACommittedChange(): void
    {
        $editor = $this->users->create('editor@example.test', 'test-password-123', 'editor');
        $this->users->update($editor->id, 'new@example.test', 'editor', true, null, 'admin@example.test', 1);
        try {
            $this->users->update($editor->id, 'old@example.test', 'editor', true, null, 'admin@example.test', 1);
            self::fail('A stale edit must not be committed.');
        } catch (UserConflict) {
            self::assertSame('new@example.test', $this->users->get($editor->id)->email);
        }
    }

    public function testConcurrentPermissionUpdateRequiresTheSharedLock(): void
    {
        $lock = $this->locks->createLock('identity-account-management');
        self::assertTrue($lock->acquire());
        try {
            $this->users->update($this->adminId, 'new@example.test', 'admin', true, null, 'admin@example.test', 1);
            self::fail('An overlapping account update must wait for the lock.');
        } catch (UserFacingError $exception) {
            self::assertStringContainsString('in progress', $exception->getMessage());
        } finally {
            $lock->release();
        }
        self::assertSame('admin@example.test', $this->users->get($this->adminId)->email);
        self::assertSame('new@example.test', $this->users->update($this->adminId, 'new@example.test', 'admin', true, null, 'admin@example.test', 1)->email);
    }

    public function testActorPermissionsAreReloadedAfterAcquiringTheLock(): void
    {
        $other = $this->users->create('other@example.test', 'test-password-123', 'admin');
        // The first entity manager already holds the old administrator snapshot.
        self::assertSame('admin', $this->repository->find($other->id)?->getRole());
        $second = new EntityManager(
            DriverManager::getConnection(['driver' => 'pdo_sqlite', 'path' => $this->database]),
            $this->em->getConfiguration(),
        );
        try {
            $otherUsers = new ManageUsers(new DoctrineUserRepository($second), self::getContainer()->get(PasswordHasher::class), $this->locks);
            $otherUsers->update($other->id, $other->email, 'editor', true, null, 'admin@example.test', 1);
            try {
                $this->users->update($this->adminId, 'admin@example.test', 'editor', true, null, 'other@example.test', 1);
                self::fail('A concurrently demoted actor must not remove the remaining administrator.');
            } catch (UserFacingError $exception) {
                self::assertStringContainsString('active administrator', $exception->getMessage());
            }
            self::assertSame('admin', $this->users->get($this->adminId)->role);
        } finally {
            $second->close();
            $second->getConnection()->close();
        }
    }

    public function testMissingUsersAreReportedAsMissing(): void
    {
        $this->expectException(UserNotFound::class);
        $this->users->get(str_repeat('f', 32));
    }
}
