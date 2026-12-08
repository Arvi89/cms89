<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Contracts\PageAddressPolicy;
use Cms89\Cms\Content\Domain\DuplicateSlug;
use Cms89\Cms\Content\Domain\PageRepository;

final readonly class UpdatePage
{
    public function __construct(private PageRepository $pages, private ?PageAddressPolicy $addresses = null)
    {
    }

    public function __invoke(string $id, PageInput $input, int $version): void
    {
        $page = $this->pages->find($id) ?? throw new PageNotFound();
        PageVersion::expect($page, $version);
        $slug = trim($input->slug);
        $existing = $this->pages->findBySlug($slug);
        if (null !== $existing && $existing->getId() !== $id) {
            throw new DuplicateSlug();
        }
        if (null !== ($routeKey = $page->getRouteKey()) && $slug !== $page->getSlug()) {
            $this->addresses?->check($slug, $routeKey);
        }
        $page->revise($input->title, $input->slug, $input->content);
        $page->setDisplay($input->showTitle, $input->showDate);
        $this->pages->save($page);
    }
}
