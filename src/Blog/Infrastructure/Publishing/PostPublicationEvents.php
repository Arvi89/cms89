<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Publishing;

use App\Blog\Contracts\Event\PostDeleted;
use App\Blog\Contracts\Event\PostPublished;
use App\Blog\Contracts\Event\PostUnpublished;
use App\Publishing\Contracts\PublicationWorkflow;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;

final readonly class PostPublicationEvents
{
    public function __construct(private PublicationWorkflow $workflow)
    {
    }

    #[AsEventListener(event: PostPublished::class)]
    #[AsEventListener(event: PostUnpublished::class)]
    #[AsEventListener(event: PostDeleted::class)]
    public function changed(PostPublished|PostUnpublished|PostDeleted $event): void
    {
        $this->workflow->changed('post', $event->postId);
    }
}
