<?php

declare(strict_types=1);

namespace App\Blog\Domain;

final class Series
{
    private int $version = 1;

    public function __construct(private string $id, private string $title, private string $slug, private string $description = '', private array $postIds = [])
    {
        if (!preg_match('/^[a-f0-9]{32}$/D', $id)) {
            throw new \DomainException('Invalid series.');
        }
        $this->revise($title, $slug, $description, $postIds);
    }

    public function revise(string $title, string $slug, string $description, array $ids): void
    {
        $title = trim($title);
        $description = trim($description);
        if ('' === $title || mb_strlen($title) > 100 || preg_match('/[\x00-\x1f\x7f]/u', $title)) {
            throw new \DomainException('Give the series a title of up to 100 characters.');
        }
        if (strlen($slug) > 100 || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $slug)) {
            throw new \DomainException('Choose a short lowercase series address.');
        }
        if (mb_strlen($description) > 1000) {
            throw new \DomainException('Keep the series introduction below 1,000 characters.');
        }
        if (!array_is_list($ids) || count($ids) > 500 || count(array_unique($ids)) !== count($ids)) {
            throw new \DomainException('Choose a unique order for up to 500 posts.');
        }
        foreach ($ids as $id) {
            if (!is_string($id) || !preg_match('/^[a-f0-9]{32}$/D', $id)) {
                throw new \DomainException('Choose valid series posts.');
            }
        }
        $this->title = $title;
        $this->slug = $slug;
        $this->description = $description;
        $this->postIds = $ids;
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getTitle(): string
    {
        return $this->title;
    }

    public function getSlug(): string
    {
        return $this->slug;
    }

    public function getDescription(): string
    {
        return $this->description;
    }

    public function getPostIds(): array
    {
        return $this->postIds;
    }

    public function getVersion(): int
    {
        return $this->version;
    }
}
