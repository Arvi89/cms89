<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Application;

/** Builds the public address of a shared draft preview; the HTTP layer signs it. */
interface PreviewUrls
{
    public function url(string $id, \DateTimeImmutable $expires): string;
}
