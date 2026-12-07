<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Mail;

use Cms89\Cms\Identity\Application\AccountMessages;
use Cms89\Cms\Identity\Application\LocalReturnPath;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AsAlias(AccountMessages::class)]
final readonly class AccountMailer implements AccountMessages
{
    public function __construct(
        private MailerInterface $mailer,
        private UrlGeneratorInterface $urls,
        private LoggerInterface $logger,
        #[Autowire('%env(MAILER_FROM)%')] private string $sender,
        #[Autowire('%env(DEFAULT_URI)%')] private string $baseUri,
    ) {
    }

    public function verification(string $email, string $name, string $token, ?string $returnPath = null): void
    {
        $parameters = ['token' => $token];
        if (null !== $returnPath = LocalReturnPath::validate($returnPath)) {
            $parameters['_target_path'] = $returnPath;
        }
        $url = $this->url('member_verify', $parameters);
        $this->send((new Email())->from($this->sender)->to($email)->subject('Verify your CMS89 account')->text('Hello '.$name.",\n\nVerify your email address to finish creating your account:\n\n".$url."\n\nThis link expires in 24 hours and can be used once. If you did not request an account, ignore this message.\n"));
    }

    public function passwordReset(string $email, string $name, string $token): void
    {
        $url = $this->url('member_reset_password', ['token' => $token]);
        $this->send((new Email())->from($this->sender)->to($email)->subject('Reset your CMS89 password')->text('Hello '.$name.",\n\nChoose a new password using this link:\n\n".$url."\n\nThis link expires in one hour and can be used once. If you did not request it, ignore this message. Your password has not changed.\n"));
    }

    private function url(string $route, array $parameters): string
    {
        $parts = parse_url($this->baseUri);
        if (false === $parts || !in_array($parts['scheme'] ?? '', ['http', 'https'], true) || !isset($parts['host'])) {
            throw new \LogicException('Configure a valid DEFAULT_URI for account emails.');
        }
        $origin = $parts['scheme'].'://'.$parts['host'].(isset($parts['port']) ? ':'.$parts['port'] : '');

        return $origin.$this->urls->generate($route, $parameters, UrlGeneratorInterface::ABSOLUTE_PATH);
    }

    private function send(Email $message): void
    {
        try {
            $this->mailer->send($message);
        } catch (TransportExceptionInterface $error) {
            $this->logger->error('An account email could not be delivered.', ['exception' => $error]);
        }
    }
}
