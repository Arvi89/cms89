<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Domain\DuplicateSlug;
use Cms89\Cms\Content\Domain\PageRepository;

final readonly class UpdatePage
{
    public function __construct(private PageRepository $pages)
    {
    }

    public function __invoke(string $id, PageInput $input, int $version): void
    {
        $page = $this->pages->find($id) ?? throw new PageNotFound();
        PageVersion::expect($page, $version);
        $existing = $this->pages->findBySlug(trim($input->slug));
        if (null !== $existing && $existing->getId() !== $id) {
            throw new DuplicateSlug();
        }
        $page->revise($input->title, $input->slug, $input->content);
        $page->setDisplay($input->showTitle, $input->showDate);
        $this->pages->save($page);
    }
}
