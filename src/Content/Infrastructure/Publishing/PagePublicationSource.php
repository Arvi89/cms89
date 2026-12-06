<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Publishing;

use App\Content\Contracts\DocumentFormat;
use App\Content\Contracts\PagePresentations;
use App\Content\Contracts\PublishedPage;
use App\Content\Domain\Document;
use App\Content\Domain\Page;
use App\Content\Domain\PageRepository;
use App\Publishing\Contracts\PublicationDraft;
use App\Publishing\Contracts\PublicationSource;
use App\Publishing\Contracts\ReviewDraft;
use App\Publishing\Contracts\ReviewDraftSource;
use App\Shared\Error\UserFacingError;
use App\Site\Contracts\SiteNavigation;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.publication_source')]
final readonly class PagePublicationSource implements PublicationSource, ReviewDraftSource
{
    public function __construct(
        private PageRepository $pages,
        private DocumentFormat $documents,
        private PagePresentations $presentations,
        private SiteNavigation $site,
        private Connection $db,
    ) {
    }

    public function type(): string
    {
        return 'page';
    }

    public function editorRoute(): string
    {
        return 'admin_editor_edit';
    }

    private function get(string $id): Page
    {
        return $this->pages->find($id) ?? throw new UserFacingError('This page is no longer available.');
    }

    public function draft(string $id): PublicationDraft
    {
        $page = $this->get($id);
        $check = clone $page;
        $check->publish();

        return new PublicationDraft($id, $page->getTitle(), $page->getVersion(), $page->getStatus()->value, $page->draftSnapshot());
    }

    public function reviewDraft(string $id): ?ReviewDraft
    {
        $row = $this->db->fetchAssociative('SELECT draft_version, title, content FROM content_pages WHERE id = ?', [$id]);

        return false === $row ? null : new ReviewDraft((int) $row['draft_version'], $row['title'], $row['content']);
    }

    private function apply(Page $page, array $s): void
    {
        $document = Document::fromArray($this->documents->normalize($s['document']));
        $page->reviseDocument($s['title'], $s['slug'], $document);
        $page->setDisplay($s['showTitle'], $s['showDate']);
        $page->setSeo($s['seo']);
        $page->setSidebar($s['sidebar']);
    }

    public function publish(string $id, array $snapshot, ?\DateTimeImmutable $at = null): void
    {
        $page = $this->get($id);
        $draft = $page->draftSnapshot();
        $other = $this->pages->findBySlug($snapshot['slug']);
        if (null !== $other && $other->getId() !== $id) {
            throw new UserFacingError('The scheduled address is now used by another page.');
        }
        try {
            $this->apply($page, $snapshot);
            $page->publish($at);
        } finally {
            $this->apply($page, $draft);
        }
        $this->pages->save($page);
    }

    public function preview(string $id, array $s): array
    {
        $page = $this->get($id);
        if (null !== $page->getRouteKey()) {
            $view = $this->presentations->present(new PublishedPage($id, $s['title'], $s['slug'], '', $s['document'], new \DateTimeImmutable(), $s['showTitle'], $s['showDate'], $page->getRouteKey(), $s['seo'], $s['sidebar']), $this->site->homepageId() === $id);

            return ['template' => $view->template, 'values' => [...$view->parameters, 'force_public_layout' => true]];
        }

        return ['template' => '@editor/preview.html.twig', 'values' => ['preview_type' => 'page', 'preview_title' => $s['title'], 'document' => $s['document'], 'show_title' => $s['showTitle'], 'show_date' => $s['showDate'], 'seo' => $s['seo'], 'page_sidebar_choice' => $s['sidebar'], 'is_homepage' => $this->site->homepageId() === $id]];
    }
}
