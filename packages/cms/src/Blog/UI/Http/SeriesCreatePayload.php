<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class SeriesCreatePayload
{
    public function __construct(#[Assert\NotBlank, Assert\Length(max: 100)] public string $title)
    {
    }
}
