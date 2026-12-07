<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Infrastructure\Usage;

use Cms89\Cms\Media\Contracts\MediaUsageLookup;
use Cms89\Cms\Media\Contracts\MediaUsageProvider;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(MediaUsageLookup::class)]
final readonly class TaggedMediaUsageLookup implements MediaUsageLookup
{
    /** @param iterable<MediaUsageProvider> $providers */
    public function __construct(
        #[AutowireIterator('app.media_usage_provider')]
        private iterable $providers,
    ) {
    }

    public function all(): array
    {
        $result = [];
        foreach ($this->providers as $provider) {
            $result = [...$result, ...$provider->all()];
        }

        return $result;
    }

    public function forAssets(array $assetIds): array
    {
        if ([] === $assetIds) {
            return [];
        }
        $result = [];
        foreach ($this->providers as $provider) {
            $result = [...$result, ...$provider->forAssets($assetIds)];
        }

        return $result;
    }

    public function forContent(string $type, string $id): array
    {
        $result = [];
        foreach ($this->providers as $provider) {
            $result = [...$result, ...$provider->forContent($type, $id)];
        }

        return $result;
    }

    public function isPublished(string $assetId): bool
    {
        foreach ($this->providers as $provider) {
            if ($provider->isPublished($assetId)) {
                return true;
            }
        }

        return false;
    }
}
