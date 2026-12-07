<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class Gallery
{
    public const MAX_IMAGES = 20;

    private string $id;
    private int $version = 1;
    private string $name;
    private string $searchName;
    private array $images;
    private string $layout;
    private int $columns;
    private bool $lightbox;
    private bool $archived = false;
    private \DateTimeImmutable $createdAt;
    private \DateTimeImmutable $updatedAt;

    public function __construct(
        string $name,
        array $images,
        string $layout = 'grid',
        int $columns = 3,
        bool $lightbox = true,
    ) {
        $this->id = bin2hex(random_bytes(16));
        $this->createdAt = new \DateTimeImmutable();
        $this->replace($name, $images, $layout, $columns, $lightbox);
    }

    public function replace(string $name, array $images, string $layout, int $columns, bool $lightbox): void
    {
        $name = trim($name);
        if ('' === $name || mb_strlen($name) > 120 || preg_match('/[\x00-\x1f\x7f]/u', $name)) {
            throw new UserFacingError('Give the gallery a name between 1 and 120 characters.');
        }
        if (!in_array($layout, ['grid', 'slideshow'], true) || !in_array($columns, [2, 3, 4], true)) {
            throw new UserFacingError('Choose an image grid or slideshow and two, three or four columns.');
        }
        $images = self::normalizeImages($images);
        $this->name = $name;
        $this->searchName = mb_strtolower($name);
        $this->images = $images;
        $this->layout = $layout;
        $this->columns = $columns;
        $this->lightbox = $lightbox;
        $this->updatedAt = new \DateTimeImmutable();
    }

    /** @return list<array{src: string, alt: string, caption: string}> */
    public static function normalizeImages(array $images): array
    {
        if (!array_is_list($images) || count($images) < 1 || count($images) > self::MAX_IMAGES) {
            throw new UserFacingError('Choose between 1 and 20 images for the gallery.');
        }
        $result = [];
        $seen = [];
        foreach ($images as $image) {
            if (!is_array($image) || array_diff(array_keys($image), ['src', 'alt', 'caption'])
                || !is_string($image['src'] ?? null)
                || !preg_match('#^/media/images/[a-f0-9]{64}\.(jpg|png|webp)$#D', $image['src'])
                || !is_string($image['alt'] ?? '') || mb_strlen($image['alt'] ?? '') > 500
                || !is_string($image['caption'] ?? '') || mb_strlen($image['caption'] ?? '') > 1000) {
                throw new UserFacingError('Choose library images with alternative text up to 500 characters and captions up to 1,000 characters.');
            }
            if (isset($seen[$image['src']])) {
                throw new UserFacingError('Each image can appear only once in a gallery.');
            }
            $seen[$image['src']] = true;
            $result[] = ['src' => $image['src'], 'alt' => $image['alt'] ?? '', 'caption' => $image['caption'] ?? ''];
        }

        return $result;
    }

    public function setArchived(bool $archived): void
    {
        // An explicit availability decision must also reject a concurrent write
        // when the requested value matches this request's stale in-memory value.
        $this->archived = $archived;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getVersion(): int
    {
        return $this->version;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getSearchName(): string
    {
        return $this->searchName;
    }

    public function getImages(): array
    {
        return $this->images;
    }

    public function getLayout(): string
    {
        return $this->layout;
    }

    public function getColumns(): int
    {
        return $this->columns;
    }

    public function hasLightbox(): bool
    {
        return $this->lightbox;
    }

    public function isArchived(): bool
    {
        return $this->archived;
    }

    public function getCreatedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function getUpdatedAt(): \DateTimeImmutable
    {
        return $this->updatedAt;
    }
}
