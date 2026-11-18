<?php

declare(strict_types=1);

namespace App\Blog\Contracts;

interface PostLibrary
{
    public function list(string $search, string $status, int $page): array;
}
