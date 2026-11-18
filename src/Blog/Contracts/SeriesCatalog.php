<?php

declare(strict_types=1);

namespace App\Blog\Contracts;

interface SeriesCatalog
{
    /** @return list<array{id:string,title:string,slug:string,description:string,version:int}> */
    public function all(): array;

    public function find(string $id): ?array;
}
