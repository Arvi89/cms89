<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Navigation;

use App\Content\Domain\Page;
use App\Content\Domain\PageRepository;
use App\Content\Domain\PageStatus;
use App\Site\Contracts\NavigationTarget;
use App\Site\Contracts\NavigationTargetProvider;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.navigation_target_provider')]
final readonly class PageNavigationTargetProvider implements NavigationTargetProvider
{
    public function __construct(private PageRepository $pages, private UrlGeneratorInterface $urls)
    {
    }

    public function type(): string
    {
        return 'page';
    }

    /** @return list<NavigationTarget> */
    public function all(): array
    {
        return array_map($this->target(...), $this->pages->all());
    }

    public function find(string $id): ?NavigationTarget
    {
        $page = $this->pages->find($id);

        return null === $page ? null : $this->target($page);
    }

    private function target(Page $page): NavigationTarget
    {
        $published = PageStatus::Published === $page->getStatus();

        return new NavigationTarget(
            'page',
            $page->getId(),
            $published ? $page->getPublishedTitle() : $page->getTitle(),
            $published ? $this->urls->generate('public_page', ['slug' => $page->getPublishedSlug()]) : null,
            $this->urls->generate('admin_editor_edit', ['id' => $page->getId()]),
            $published ? 'published' : 'draft',
        );
    }
}
