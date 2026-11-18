<?php

declare(strict_types=1);

namespace App\Blog\Contracts;

final readonly class PublishedCategory
{
    public function __construct(public string $id, public string $name, public string $slug, public int $count)
    {
    }
}
