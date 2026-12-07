<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Media;

use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageMediaReference;
use Cms89\Cms\Content\Domain\PageStatus;
use Doctrine\DBAL\Connection;

/** Maintained in the same transaction as the page to keep visibility consistent. */
final readonly class PageMediaReferences
{
    public function __construct(private Connection $connection)
    {
    }

    public function replace(Page $page): void
    {
        $draft = $page->getDocument()->mediaReferenceIds();
        $published = PageStatus::Published === $page->getStatus() ? $page->getPublishedDocument()->mediaReferenceIds() : [];
        if (isset($page->getSeo()['socialImage']['src'])) {
            $draft[] = basename($page->getSeo()['socialImage']['src']);
        }
        if (PageStatus::Published === $page->getStatus() && isset($page->getPublishedSeo()['socialImage']['src'])) {
            $published[] = basename($page->getPublishedSeo()['socialImage']['src']);
        }
        $this->remove($page->getId());
        foreach (array_unique([...$draft, ...$published]) as $assetId) {
            $reference = new PageMediaReference($page->getId(), $assetId, in_array($assetId, $draft, true), in_array($assetId, $published, true));
            $this->connection->insert('content_media_references', [
                'page_id' => $reference->pageId,
                'asset_id' => $reference->assetId,
                'draft' => (int) $reference->draft,
                'published' => (int) $reference->published,
            ]);
        }
    }

    public function remove(string $pageId): void
    {
        $this->connection->delete('content_media_references', ['page_id' => $pageId]);
    }
}
