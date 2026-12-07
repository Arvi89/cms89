<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Publishing;

use Cms89\Cms\Content\Contracts\Event\PageDeleted;
use Cms89\Cms\Content\Contracts\Event\PagePublished;
use Cms89\Cms\Content\Contracts\Event\PageUnpublished;
use Cms89\Cms\Publishing\Contracts\PublicationWorkflow;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;

final readonly class PagePublicationEvents
{
    public function __construct(private PublicationWorkflow $workflow)
    {
    }

    #[AsEventListener(event: PagePublished::class)]
    #[AsEventListener(event: PageUnpublished::class)]
    #[AsEventListener(event: PageDeleted::class)]
    public function changed(PagePublished|PageUnpublished|PageDeleted $event): void
    {
        $this->workflow->changed('page', $event->pageId);
    }
}
