<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Domain\DuplicateSlug;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageRepository;

final readonly class CreatePage
{
    public function __construct(private PageRepository $pages)
    {
    }

    public function __invoke(PageInput $input): Page
    {
        $page = new Page($input->title, $input->slug, $input->content);
        if (null !== $this->pages->findBySlug($page->getSlug())) {
            throw new DuplicateSlug();
        }
        $page->setDisplay($input->showTitle, $input->showDate);
        $this->pages->save($page);

        return $page;
    }
}
