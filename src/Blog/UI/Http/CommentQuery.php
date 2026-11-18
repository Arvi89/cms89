<?php

declare(strict_types=1);

namespace App\Blog\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class CommentQuery
{
    public function __construct(#[Assert\Range(min: 1, max: 100000)] public int $commentPage = 1)
    {
    }
}
