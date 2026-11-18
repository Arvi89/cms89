<?php

declare(strict_types=1);

namespace App\Content\Application;

use App\Content\Domain\DuplicateSlug;
use App\Content\Domain\Page;
use App\Content\Domain\PageRepository;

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
