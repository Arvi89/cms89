<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Domain\PageRepository;

final readonly class UnpublishPage
{
    public function __construct(private PageRepository $pages)
    {
    }

    public function __invoke(string $id, int $version): void
    {
        $page = $this->pages->find($id) ?? throw new PageNotFound();
        PageVersion::expect($page, $version);
        $page->unpublish();
        $this->pages->save($page);
    }
}
