<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI\Http;

use Symfony\Component\Serializer\Attribute\SerializedName;

/**
 * The query an AI app opens the sign-in page with (RFC 6749, section 4.1.1, with PKCE).
 * Nothing is required here: SignInController decides which problems go back to the app.
 */
final readonly class AuthorizationRequest
{
    public function __construct(
        #[SerializedName('response_type')]
        public ?string $responseType = null,
        #[SerializedName('client_id')]
        public ?string $clientId = null,
        #[SerializedName('redirect_uri')]
        public ?string $redirectUri = null,
        #[SerializedName('code_challenge')]
        public ?string $codeChallenge = null,
        #[SerializedName('code_challenge_method')]
        public ?string $codeChallengeMethod = null,
        public ?string $state = null,
        public ?string $scope = null,
        public ?string $resource = null,
    ) {
    }
}
