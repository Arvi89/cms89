<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Contracts;

interface ReviewDrafts
{
    public function find(string $type, string $id): ?ReviewDraft;
}
