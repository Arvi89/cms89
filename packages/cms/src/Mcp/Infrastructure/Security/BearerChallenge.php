<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Infrastructure\Security;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Http\Authentication\AuthenticationFailureHandlerInterface;
use Symfony\Component\Security\Http\EntryPoint\AuthenticationEntryPointInterface;

/**
 * The 401 that starts sign-in: MCP clients read resource_metadata from it to find where
 * people sign in (RFC 9728, section 5.1), then open the sign-in page.
 */
final readonly class BearerChallenge implements AuthenticationEntryPointInterface, AuthenticationFailureHandlerInterface
{
    public function __construct(private UrlGeneratorInterface $urls)
    {
    }

    public function start(Request $request, ?AuthenticationException $authException = null): Response
    {
        return $this->challenge(null);
    }

    public function onAuthenticationFailure(Request $request, AuthenticationException $exception): Response
    {
        return $this->challenge('invalid_token');
    }

    private function challenge(?string $error): Response
    {
        $metadata = $this->urls->generate('cms89_mcp_resource_metadata', [], UrlGeneratorInterface::ABSOLUTE_URL);
        $header = 'Bearer resource_metadata="'.$metadata.'"'.(null === $error ? '' : ', error="'.$error.'", error_description="The access token is invalid, expired or revoked."');

        return new JsonResponse(
            ['error' => $error ?? 'unauthorized', 'error_description' => 'Connect this app by signing in to the site, or use a token from Extensions → AI connections.'],
            Response::HTTP_UNAUTHORIZED,
            ['WWW-Authenticate' => $header, 'Cache-Control' => 'no-store'],
        );
    }
}
