<?php

declare(strict_types=1);

namespace App\Identity\Contracts;

interface CurrentIdentity
{
    public function id(): ?string;

    public function displayName(): ?string;

    public function username(): ?string;

    public function email(): ?string;
}
