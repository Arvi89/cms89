<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Cms89\Cms\Comments\Contracts\Event\CommentSubmitted;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;

#[AsEventListener(event: CommentSubmitted::class)]
final class CommentSubmissionCounter
{
    private int $count = 0;

    public function __invoke(): void
    {
        ++$this->count;
    }

    public function count(): int
    {
        return $this->count;
    }
}
