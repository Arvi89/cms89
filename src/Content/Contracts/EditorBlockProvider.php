<?php

declare(strict_types=1);

namespace App\Content\Contracts;

/** Data-only editor definitions; validation and public rendering remain separate. */
interface EditorBlockProvider
{
    public function blocks(): array;
}
