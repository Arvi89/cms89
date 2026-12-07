<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Contracts;

interface CurrentIdentity
{
    public function id(): ?string;

    public function displayName(): ?string;

    public function username(): ?string;

    public function email(): ?string;
}
