<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Publishing;

use Cms89\Cms\Content\Application\Editing\ContentPageEditor;
use Cms89\Cms\Content\Contracts\PagePresentations;
use Cms89\Cms\Content\Contracts\PublishedPage;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageRepository;
use Cms89\Cms\Publishing\Contracts\PublicationDraft;
use Cms89\Cms\Publishing\Contracts\PublicationSource;
use Cms89\Cms\Publishing\Contracts\ReviewDraft;
use Cms89\Cms\Publishing\Contracts\ReviewDraftSource;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.publication_source')]
final readonly class PagePublicationSource implements PublicationSource, ReviewDraftSource
{
    public function __construct(
        private PageRepository $pages,
        private ContentPageEditor $editor,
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

        return new PublicationDraft($id, $page->getTitle(), $page->getVersion(), $page->getStatus()->value, $page->draftSnapshot()->toArray());
    }

    public function reviewDraft(string $id): ?ReviewDraft
    {
        $row = $this->db->fetchAssociative('SELECT draft_version, title, content FROM content_pages WHERE id = ?', [$id]);

        return false === $row ? null : new ReviewDraft((int) $row['draft_version'], $row['title'], $row['content']);
    }

    public function publish(string $id, array $snapshot, ?\DateTimeImmutable $at = null): void
    {
        $this->editor->publishSnapshot($id, $snapshot, $at);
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
