<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class TaxonomyTerm
{
    private string $id;
    private int $version = 1;

    public function __construct(private string $type, private string $name, private string $slug)
    {
        $this->id = bin2hex(random_bytes(16));
        if (!in_array($type, ['category', 'tag'], true)) {
            throw new UserFacingError('Choose a category or tag.');
        }
        $this->revise($name, $slug);
    }

    public function revise(string $name, string $slug): void
    {
        $name = trim($name);
        $slug = trim($slug);
        if ('' === $name || mb_strlen($name) > 100) {
            throw new UserFacingError('Use a name between 1 and 100 characters.');
        }
        if (strlen($slug) > 100 || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $slug)) {
            throw new UserFacingError('Use up to 100 lowercase letters, numbers, and single hyphens for the slug.');
        }
        $this->name = $name;
        $this->slug = $slug;
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getType(): string
    {
        return $this->type;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getSlug(): string
    {
        return $this->slug;
    }

    public function getVersion(): int
    {
        return $this->version;
    }
}
