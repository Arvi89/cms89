<?php

declare(strict_types=1);

namespace App\Tests\Identity\Infrastructure\Mail;

use Cms89\Classifieds\Application\ContactRelay;
use Cms89\Cms\Identity\Application\AccountMessages;
use Cms89\Directory\Application\InvitationMailer;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Mime\Email;

/**
 * An app installed as packages/cms/README.md describes has no MAILER_FROM: Flex recipes write
 * MAILER_DSN and DEFAULT_URI to its .env, but nothing writes the sender. The CMS bundle
 * supplies one, so account emails and the plugins that send mail still work.
 */
final class MailerFromDefaultTest extends KernelTestCase
{
    /** @var array{env: ?string, server: ?string, process: string|false} */
    private array $saved;

    protected function setUp(): void
    {
        // Remove the variable from every place Symfony reads it, whatever this repository's
        // .env or the developer's shell holds, to stand in for a host app that never set it.
        $this->saved = ['env' => $_ENV['MAILER_FROM'] ?? null, 'server' => $_SERVER['MAILER_FROM'] ?? null, 'process' => getenv('MAILER_FROM')];
        unset($_ENV['MAILER_FROM'], $_SERVER['MAILER_FROM']);
        putenv('MAILER_FROM');
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        unset($_ENV['MAILER_FROM'], $_SERVER['MAILER_FROM']);
        putenv('MAILER_FROM');
        if (null !== $this->saved['env']) {
            $_ENV['MAILER_FROM'] = $this->saved['env'];
        }
        if (null !== $this->saved['server']) {
            $_SERVER['MAILER_FROM'] = $this->saved['server'];
        }
        if (false !== $this->saved['process']) {
            putenv('MAILER_FROM='.$this->saved['process']);
        }
    }

    public function testAccountEmailsComeFromTheBundleSenderWhenTheAppSetsNone(): void
    {
        self::bootKernel();

        self::getContainer()->get(AccountMessages::class)->passwordReset('reader@example.test', 'Reader', 'reset-token');

        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Email::class, $email);
        self::assertSame('"CMS89" <no-reply@example.test>', $email->getFrom()[0]->toString());
    }

    public function testPluginsThatSendMailStartWithoutAnAppSender(): void
    {
        self::bootKernel();

        // Building these services resolves %env(MAILER_FROM)%; a missing variable would throw here.
        self::assertInstanceOf(ContactRelay::class, self::getContainer()->get(ContactRelay::class));
        self::assertInstanceOf(InvitationMailer::class, self::getContainer()->get(InvitationMailer::class));
    }

    public function testTheAppsOwnSenderTakesPrecedence(): void
    {
        $_ENV['MAILER_FROM'] = $_SERVER['MAILER_FROM'] = 'My site <accounts@my-site.example>';
        self::bootKernel();

        self::getContainer()->get(AccountMessages::class)->passwordReset('reader@example.test', 'Reader', 'reset-token');

        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Email::class, $email);
        self::assertSame('"My site" <accounts@my-site.example>', $email->getFrom()[0]->toString());
    }
}
