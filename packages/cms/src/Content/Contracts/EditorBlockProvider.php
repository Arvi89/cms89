<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

/** Data-only editor definitions; validation and public rendering remain separate. */
interface EditorBlockProvider
{
    public function blocks(): array;
}
