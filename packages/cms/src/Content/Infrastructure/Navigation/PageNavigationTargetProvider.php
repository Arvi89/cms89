<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Navigation;

use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageStatus;
use Cms89\Cms\Site\Contracts\NavigationTarget;
use Cms89\Cms\Site\Contracts\NavigationTargetProvider;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.navigation_target_provider')]
final readonly class PageNavigationTargetProvider implements NavigationTargetProvider
{
    public function __construct(private EntityManagerInterface $em, private UrlGeneratorInterface $urls)
    {
    }

    public function type(): string
    {
        return 'page';
    }

    /** @return list<NavigationTarget> */
    public function all(): array
    {
        $rows = $this->em->getConnection()->iterateAssociative(
            'SELECT id, title, status, published_title, published_slug FROM content_pages ORDER BY updated_at DESC',
        );
        $targets = [];
        foreach ($rows as $row) {
            $targets[] = $this->target(
                $row['id'],
                $row['title'],
                PageStatus::from($row['status']),
                $row['published_title'],
                $row['published_slug'],
            );
        }

        return $targets;
    }

    public function find(string $id): ?NavigationTarget
    {
        $page = $this->em->find(Page::class, $id);

        return null === $page ? null : $this->target(
            $page->getId(),
            $page->getTitle(),
            $page->getStatus(),
            $page->getPublishedTitle(),
            $page->getPublishedSlug(),
        );
    }

    private function target(
        string $id,
        string $title,
        PageStatus $status,
        ?string $publishedTitle,
        ?string $publishedSlug,
    ): NavigationTarget {
        $published = PageStatus::Published === $status;

        return new NavigationTarget(
            'page',
            $id,
            $published ? ($publishedTitle ?? 'Untitled page') : $title,
            $published && null !== $publishedTitle && null !== $publishedSlug ? $this->urls->generate('public_page', ['slug' => $publishedSlug]) : null,
            $this->urls->generate('admin_editor_edit', ['id' => $id]),
            $status->value,
        );
    }
}
