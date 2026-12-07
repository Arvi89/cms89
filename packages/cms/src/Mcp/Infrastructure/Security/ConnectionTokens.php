<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Infrastructure\Security;

use Cms89\Cms\Identity\Contracts\IntegrationAccounts;
use Cms89\Cms\Mcp\Application\ConnectionContext;
use Cms89\Cms\Mcp\Application\Connections;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Security\Core\Exception\BadCredentialsException;
use Symfony\Component\Security\Http\AccessToken\AccessTokenHandlerInterface;
use Symfony\Component\Security\Http\Authenticator\Passport\Badge\UserBadge;

/**
 * Authenticates a request to /mcp by its bearer token: the token an app got by signing in,
 * or one the editor copied from AI connections. Tools then act as that editor, through that connection.
 */
final readonly class ConnectionTokens implements AccessTokenHandlerInterface
{
    public function __construct(
        private Connections $connections,
        private IntegrationAccounts $accounts,
        private ConnectionContext $context,
    ) {
    }

    public function getUserBadgeFrom(#[\SensitiveParameter] string $accessToken): UserBadge
    {
        try {
            $connection = $this->connections->authenticate($accessToken);
        } catch (UserFacingError) {
            throw new BadCredentialsException('Invalid access token.');
        }
        $account = $this->accounts->editor($connection->ownerId) ?? throw new BadCredentialsException('Invalid access token.');
        $this->context->bind($connection->id);

        return new UserBadge($account['email']);
    }
}
