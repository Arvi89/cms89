<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI\Http;

use Symfony\Component\Serializer\Attribute\SerializedName;
use Symfony\Component\Validator\Constraints as Assert;

/** What an AI app sends to register itself (RFC 7591). Other metadata is ignored. */
final readonly class ClientRegistration
{
    /** @param list<mixed> $redirectUris */
    public function __construct(
        #[SerializedName('redirect_uris')]
        #[Assert\Count(min: 1, max: 10)]
        public array $redirectUris = [],
        #[SerializedName('client_name')]
        #[Assert\Length(max: 200)]
        public ?string $clientName = null,
    ) {
    }
}
