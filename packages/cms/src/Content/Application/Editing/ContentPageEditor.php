<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application\Editing;

use Cms89\Cms\Content\Application\PageVersion;
use Cms89\Cms\Content\Contracts\DocumentFormat;
use Cms89\Cms\Content\Contracts\EditorPage;
use Cms89\Cms\Content\Contracts\PageAddressPolicy;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PageSidebarPolicy;
use Cms89\Cms\Content\Contracts\SeoMetadata;
use Cms89\Cms\Content\Contracts\SidebarPreference;
use Cms89\Cms\Content\Domain\Document;
use Cms89\Cms\Content\Domain\DuplicateSlug;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageRepository;
use Cms89\Cms\Content\Domain\PageSnapshot;
use Cms89\Cms\Shared\Error\UserFacingError;

final readonly class ContentPageEditor implements PageEditor
{
    public function __construct(
        private PageRepository $pages,
        private DocumentFormat $documents,
        private ?PageSidebarPolicy $sidebars = null,
        private ?PageAddressPolicy $addresses = null,
    ) {
    }

    public function validateSeo(array $seo): array
    {
        return SeoMetadata::normalize($seo, $this->documents);
    }

    public function validateDocument(array $document): array
    {
        return $this->documents->normalize($document);
    }

    public function getByRouteKey(string $key): EditorPage
    {
        return $this->view($this->pages->findByRouteKey($key) ?? throw new PageMissing());
    }

    public function get(string $id): EditorPage
    {
        return $this->view($this->pages->find($id) ?? throw new PageMissing());
    }

    public function save(
        string $id,
        int $version,
        string $title,
        string $slug,
        array $document,
        bool $showTitle = true,
        bool $showDate = true,
        ?array $seo = null,
        ?array $sidebar = null,
    ): EditorPage {
        $document = Document::fromArray($this->documents->normalize($document));
        $seo = null === $seo ? null : $this->validateSeo($seo);
        $page = $this->pages->find($id);
        if (null !== $page) {
            PageVersion::expect($page, $version);
        } elseif (0 !== $version) {
            throw new PageMissing();
        }
        if (null !== $sidebar) {
            $sidebar = SidebarPreference::normalize($sidebar);
            if ($sidebar !== ($page?->getSidebar() ?? [])) {
                $sidebar = $this->sidebars?->validate($sidebar, $id, $page?->getRouteKey(), $page?->getSidebar() ?? []) ?? $sidebar;
            }
        }
        $title = '' === trim($title) ? 'Untitled page' : $title;
        $slug = '' === trim($slug) ? 'page-'.substr($id, 0, 12) : trim($slug);
        $existing = $this->pages->findBySlug($slug);
        if (null !== $existing && $existing->getId() !== $id) {
            throw new DuplicateSlug();
        }
        if (null !== $page && null !== ($routeKey = $page->getRouteKey()) && $slug !== $page->getSlug()) {
            $this->addresses?->check($slug, $routeKey);
        }
        if (null === $page) {
            $page = new Page($title, $slug, '', $id, $document);
        } else {
            $page->reviseDocument($title, $slug, $document);
        }
        $page->setDisplay($showTitle, $showDate);
        if (null !== $sidebar) {
            $page->setSidebar($sidebar);
        }
        if (null !== $seo) {
            $page->setSeo($seo);
        }
        $this->pages->save($page);

        return $this->view($page);
    }

    public function publish(string $id, int $version): EditorPage
    {
        $page = $this->pages->find($id) ?? throw new PageMissing();
        PageVersion::expect($page, $version);
        $page->publish();
        $this->pages->save($page);

        return $this->view($page);
    }

    public function unpublish(string $id, int $version): EditorPage
    {
        $page = $this->pages->find($id) ?? throw new PageMissing();
        PageVersion::expect($page, $version);
        $page->unpublish();
        $this->pages->save($page);

        return $this->view($page);
    }

    /**
     * Publishes a scheduled snapshot without losing the draft saved since.
     *
     * @param array<string, mixed> $snapshot A PageSnapshot's stored form
     */
    public function publishSnapshot(string $id, array $snapshot, ?\DateTimeImmutable $at = null): void
    {
        $page = $this->pages->find($id) ?? throw new UserFacingError('This page is no longer available.');
        $scheduled = new PageSnapshot(
            $snapshot['title'], $snapshot['slug'], Document::fromArray($this->documents->normalize($snapshot['document'])),
            $snapshot['showTitle'], $snapshot['showDate'], $snapshot['seo'], $snapshot['sidebar'],
        );
        $other = $this->pages->findBySlug($scheduled->slug);
        if (null !== $other && $other->getId() !== $id) {
            throw new UserFacingError('The scheduled address is now used by another page.');
        }
        $page->publishSnapshot($scheduled, $at);
        $this->pages->save($page);
    }

    private function view(Page $page): EditorPage
    {
        return new EditorPage(
            $page->getId(), $page->getTitle(), $page->getSlug(), $page->getDocument()->toArray(),
            $page->getVersion(), $page->getStatus()->value, $page->hasUnpublishedChanges(),
            $page->getPublishedSlug(), $page->getUpdatedAt()->format(DATE_ATOM),
            $page->isShowTitle(), $page->isShowDate(), $page->getRouteKey(), $page->getSeo(), $page->getSidebar(),
        );
    }
}
