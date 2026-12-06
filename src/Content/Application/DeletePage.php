<?php

declare(strict_types=1);

namespace App\Content\Application;

use App\Content\Domain\PageRepository;
use App\Shared\Error\UserFacingError;

final readonly class DeletePage
{
    public function __construct(private PageRepository $pages)
    {
    }

    public function __invoke(string $id, int $version): void
    {
        $page = $this->pages->find($id) ?? throw new PageNotFound();
        PageVersion::expect($page, $version);
        if (null !== $page->getRouteKey()) {
            throw new UserFacingError('This page belongs to a site feature. Unpublish it instead of deleting it.');
        }
        $this->pages->remove($page);
    }
}
