<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Publishing;

use App\Content\Contracts\Event\PageDeleted;
use App\Content\Contracts\Event\PagePublished;
use App\Content\Contracts\Event\PageUnpublished;
use App\Publishing\Contracts\PublicationWorkflow;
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
