<?php

declare(strict_types=1);

namespace App\Content\Application\Editing;

use App\Content\Application\PageVersion;
use App\Content\Contracts\DocumentFormat;
use App\Content\Contracts\EditorPage;
use App\Content\Contracts\PageEditor;
use App\Content\Contracts\PageMissing;
use App\Content\Contracts\PageSidebarPolicy;
use App\Content\Contracts\SeoMetadata;
use App\Content\Contracts\SidebarPreference;
use App\Content\Domain\Document;
use App\Content\Domain\DuplicateSlug;
use App\Content\Domain\Page;
use App\Content\Domain\PageRepository;

final readonly class ContentPageEditor implements PageEditor
{
    public function __construct(
        private PageRepository $pages,
        private DocumentFormat $documents,
        private ?PageSidebarPolicy $sidebars = null,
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
