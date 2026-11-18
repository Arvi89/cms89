<?php

declare(strict_types=1);

namespace App\Content\Contracts;

interface EditorBlockCatalog
{
    public function all(): array;
}
