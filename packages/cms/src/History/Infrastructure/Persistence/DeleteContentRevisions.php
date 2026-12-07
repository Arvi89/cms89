<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Infrastructure\Persistence;

use Cms89\Cms\Blog\Contracts\Event\PostDeleted;
use Cms89\Cms\Content\Contracts\Event\PageDeleted;
use Doctrine\DBAL\Connection;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;

/** Deletion events run within the content repository's transaction. */
final readonly class DeleteContentRevisions
{
    public function __construct(private Connection $connection)
    {
    }

    #[AsEventListener]
    public function pageDeleted(PageDeleted $event): void
    {
        $this->connection->delete('history_revisions', ['type' => 'page', 'content_id' => $event->pageId]);
    }

    #[AsEventListener]
    public function postDeleted(PostDeleted $event): void
    {
        $this->connection->delete('history_revisions', ['type' => 'post', 'content_id' => $event->postId]);
    }
}
