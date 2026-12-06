<?php

declare(strict_types=1);

namespace App\Publishing\Contracts;

interface ReviewDrafts
{
    public function find(string $type, string $id): ?ReviewDraft;
}
