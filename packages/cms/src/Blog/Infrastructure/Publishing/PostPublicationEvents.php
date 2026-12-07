<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Publishing;

use Cms89\Cms\Blog\Contracts\Event\PostDeleted;
use Cms89\Cms\Blog\Contracts\Event\PostPublished;
use Cms89\Cms\Blog\Contracts\Event\PostUnpublished;
use Cms89\Cms\Publishing\Contracts\PublicationWorkflow;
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
