<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Infrastructure\Usage;

use Cms89\Cms\Media\Contracts\MediaUsageProvider;
use Cms89\Cms\Media\Contracts\MediaUse;
use Cms89\Cms\Media\Domain\GalleryRepository;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

/** Expand stable gallery references to the gallery's current images at read time. */
#[AutoconfigureTag('app.media_usage_provider')]
final readonly class GalleryMediaUsageProvider implements MediaUsageProvider
{
    /** @param iterable<MediaUsageProvider> $owners */
    public function __construct(
        private GalleryRepository $galleries,
        #[AutowireIterator('app.media_usage_provider', exclude: self::class)] private iterable $owners,
    ) {
    }

    public function all(): array
    {
        return $this->expand($this->galleries->memberships());
    }

    public function forAssets(array $assetIds): array
    {
        // Gallery markers are resolved by the owning page/post/theme providers.
        $images = array_values(array_filter($assetIds, static fn (string $id): bool => 1 === preg_match('/^[a-f0-9]{64}\.(jpg|png|webp)$/D', $id)));

        return [] === $images ? [] : $this->expand($this->galleries->memberships($images), $images);
    }

    public function forContent(string $type, string $id): array
    {
        if ('gallery' === $type) {
            $gallery = $this->galleries->find($id);

            return null === $gallery ? [] : array_map(
                static fn (array $image): MediaUse => new MediaUse(basename($image['src']), 'gallery', $id, $gallery->getName(), false, false),
                $gallery->getImages(),
            );
        }
        $reported = [];
        foreach ($this->owners as $provider) {
            foreach ($provider->forContent($type, $id) as $use) {
                if (str_starts_with($use->assetId, 'gallery:')) {
                    $reported[$use->assetId][] = $use;
                }
            }
        }
        if ([] === $reported) {
            return [];
        }
        $memberships = [];
        foreach (array_keys($reported) as $marker) {
            $gallery = $this->galleries->find(substr($marker, 8));
            if (null !== $gallery) {
                $memberships[] = ['id' => $gallery->getId(), 'name' => $gallery->getName(), 'images' => $gallery->getImages()];
            }
        }

        return $this->expand($memberships, includeMembership: false, reported: $reported);
    }

    public function isPublished(string $assetId): bool
    {
        foreach ($this->forAssets([$assetId]) as $use) {
            if ($use->published) {
                return true;
            }
        }

        return false;
    }

    /** @param list<array{id: string, name: string, images: array}> $galleries
     * @param list<string>|null                  $assetIds
     * @param array<string, list<MediaUse>>|null $reported
     *
     * @return list<MediaUse>
     */
    private function expand(
        array $galleries,
        ?array $assetIds = null,
        bool $includeMembership = true,
        ?array $reported = null,
    ): array {
        if ([] === $galleries) {
            return [];
        }
        if (null === $reported) {
            $reported = [];
            $markers = array_map(static fn (array $gallery): string => 'gallery:'.$gallery['id'], $galleries);
            foreach (array_chunk($markers, 500) as $batch) {
                foreach ($this->owners as $provider) {
                    foreach ($provider->forAssets($batch) as $use) {
                        $reported[$use->assetId][] = $use;
                    }
                }
            }
        }
        $filter = null === $assetIds ? null : array_fill_keys($assetIds, true);
        $result = [];
        foreach ($galleries as $gallery) {
            foreach ($gallery['images'] as $image) {
                $assetId = basename($image['src']);
                if (null !== $filter && !isset($filter[$assetId])) {
                    continue;
                }
                $uses = $reported['gallery:'.$gallery['id']] ?? [];
                if ($includeMembership) {
                    $uses[] = new MediaUse($assetId, 'gallery', $gallery['id'], $gallery['name'], false, false);
                }
                foreach ($uses as $use) {
                    $key = $assetId.':'.$use->type.':'.$use->id;
                    $previous = $result[$key] ?? null;
                    $result[$key] = new MediaUse(
                        $assetId, $use->type, $use->id, $use->title,
                        $use->draft || ($previous->draft ?? false), $use->published || ($previous->published ?? false),
                    );
                }
            }
        }

        return array_values($result);
    }
}
