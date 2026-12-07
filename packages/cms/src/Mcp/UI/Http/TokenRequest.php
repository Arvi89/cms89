<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI\Http;

use Symfony\Component\Serializer\Attribute\SerializedName;

/** A form-encoded token request: a code to exchange, or a refresh token to renew (RFC 6749, sections 4.1.3 and 6). */
final readonly class TokenRequest
{
    public function __construct(
        #[SerializedName('grant_type')]
        public ?string $grantType = null,
        #[SerializedName('client_id')]
        public ?string $clientId = null,
        public ?string $code = null,
        #[SerializedName('redirect_uri')]
        public ?string $redirectUri = null,
        #[SerializedName('code_verifier')]
        public ?string $codeVerifier = null,
        #[SerializedName('refresh_token')]
        public ?string $refreshToken = null,
    ) {
    }
}
