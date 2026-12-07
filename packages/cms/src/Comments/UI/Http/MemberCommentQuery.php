<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class MemberCommentQuery
{
    public function __construct(#[Assert\Range(min: 1, max: 100000)] public int $page = 1)
    {
    }
}
