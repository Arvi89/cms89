<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\Contracts;

interface PatternLibrary
{
    public function search(string $search = '', int $offset = 0, int $limit = 24): PatternPage;

    public function get(string $id): PatternView;

    public function save(?string $id, int $version, string $name, array $document): PatternView;

    public function rename(string $id, int $version, string $name): PatternView;

    public function remove(string $id, int $version): void;
}
