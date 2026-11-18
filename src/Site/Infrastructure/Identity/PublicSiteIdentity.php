<?php

declare(strict_types=1);

namespace App\Site\Infrastructure\Identity;

use App\Site\Contracts\SiteConfiguration;
use App\Site\Contracts\SiteIdentity;
use App\Site\Contracts\SiteIdentityProvider;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AsAlias(SiteIdentityProvider::class)]
final readonly class PublicSiteIdentity implements SiteIdentityProvider
{
    public function __construct(private SiteConfiguration $configuration, private UrlGeneratorInterface $urls)
    {
    }

    public function get(): array
    {
        $identity = SiteIdentity::normalize($this->configuration->get()->identity);
        foreach (['logo', 'icon', 'sharingImage'] as $field) {
            if (null !== $identity[$field]) {
                $identity[$field]['src'] = $this->urls->generate('content_image', ['id' => basename($identity[$field]['src'])]);
            }
        }

        return [...$identity, 'homeUrl' => $this->urls->generate('app_home')];
    }
}
