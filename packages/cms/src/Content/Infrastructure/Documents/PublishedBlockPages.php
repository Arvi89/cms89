<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Documents;

use Cms89\Cms\Content\Contracts\BlockPage;
use Cms89\Cms\Content\Contracts\BlockPages;
use Cms89\Cms\Content\Contracts\BlockPresentation;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PagePresentation;
use Cms89\Cms\Content\Contracts\PagePresentations;
use Cms89\Cms\Content\Contracts\PublishedPage;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Content\Domain\PageRepository;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AsAlias(BlockPages::class)]
final readonly class PublishedBlockPages implements BlockPages
{
    public function __construct(
        private PublishedPages $pages,
        private PageRepository $repository,
        private PagePresentations $presentations,
        private SiteNavigation $site,
        private UrlGeneratorInterface $urls,
        private RequestStack $requests,
    ) {
    }

    public function mount(string $slug, string $block): ?BlockPage
    {
        try {
            $page = $this->pages->bySlug($slug);
        } catch (PageMissing) {
            return null;
        }

        return $this->forPage($page, $block);
    }

    public function placements(string $block): array
    {
        $placements = [];
        foreach ($this->repository->published() as $page) {
            try {
                $snapshot = $this->pages->byId($page->getId());
            } catch (PageMissing) {
                continue;
            }

            if (null !== ($mount = $this->forPage($snapshot, $block))) {
                $placements[] = $mount;
            }
        }

        return $placements;
    }

    public function drafts(string $block): array
    {
        $live = array_map(static fn (BlockPage $mount): string => $mount->page->id, $this->placements($block));
        $drafts = [];
        foreach ($this->repository->all() as $page) {
            if (!in_array($page->getId(), $live, true) && null !== $this->settings($page->getDocument()->toArray(), $block)) {
                $drafts[] = ['id' => $page->getId(), 'title' => $page->getTitle()];
            }
        }

        return $drafts;
    }

    private function forPage(PublishedPage $page, string $block): ?BlockPage
    {
        $settings = $this->settings($page->document, $block);
        if (null === $settings) {
            return null;
        }
        $url = $this->site->homepageId() === $page->id
            ? $this->urls->generate('cms89_home')
            : $this->urls->generate('public_page', ['slug' => $page->slug]);

        return new BlockPage($page, $block, $url, $settings);
    }

    public function present(BlockPage $mount, string $title, BlockPresentation $block): PagePresentation
    {
        $request = $this->requests->getMainRequest();
        $request?->attributes->set('_cms89_block_page_url', $mount->url);

        $view = $this->presentations->present($mount->page, false);

        return new PagePresentation($view->template, $view->parameters + [
            'block_page_url' => $mount->url,
            'embedded' => ['name' => $mount->block, 'view' => $block],
            'embedded_title' => $title,
            'embedded_canonical' => $request?->getUriForPath($request->getPathInfo()) ?? $mount->url,
        ]);
    }

    public function presentPage(BlockPage $mount, BlockPresentation $block): PagePresentation
    {
        // The address differs from the page's, so the menu is told which page this is.
        $this->requests->getMainRequest()?->attributes->set('_cms89_block_page_url', $mount->url);
        $view = $this->presentations->present($mount->page, $this->site->homepageId() === $mount->page->id);

        return new PagePresentation($view->template, $view->parameters + ['embedded' => ['name' => $mount->block, 'view' => $block]]);
    }

    private function settings(array $node, string $block): ?array
    {
        if ('dynamicBlock' === ($node['type'] ?? null) && $block === ($node['attrs']['name'] ?? null)) {
            return $node['attrs']['settings'] ?? [];
        }

        foreach ($node['content'] ?? [] as $child) {
            if (null !== ($settings = $this->settings($child, $block))) {
                return $settings;
            }
        }

        return null;
    }
}
