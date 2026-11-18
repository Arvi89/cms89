<?php

declare(strict_types=1);

namespace App\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class GalleryVersionPayload
{
    public function __construct(#[Assert\Positive] public int $version)
    {
    }
}
