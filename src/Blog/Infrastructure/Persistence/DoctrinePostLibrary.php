<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Persistence;

use App\Blog\Contracts\PostLibrary;
use App\Shared\Persistence\LibraryPagination;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PostLibrary::class)]
final readonly class DoctrinePostLibrary implements PostLibrary
{
    public function __construct(private Connection $db, private LibraryPagination $pagination)
    {
    }

    public function list(string $search, string $status, int $page): array
    {
        $rows = $this->db->createQueryBuilder()->from('blog_posts')->select(
            'id', 'title', 'slug', 'status', 'draft_version AS version', 'updated_at AS updatedAt', 'published_slug AS publishedSlug',
            "CASE WHEN status = 'published' AND (title <> published_title OR slug <> published_slug
                OR document <> published_document OR excerpt <> published_excerpt
                OR COALESCE(featured_image, '') <> COALESCE(published_featured_image, '')
                OR show_title <> published_show_title OR show_date <> published_show_date
                OR seo <> published_seo OR taxonomy_ids <> published_taxonomy_ids
                OR COALESCE(series_id, '') <> COALESCE(published_series_id, '') OR show_toc <> published_show_toc)
                THEN 1 ELSE 0 END AS hasUnpublishedChanges",
        );

        return $this->pagination->read($rows, $search, $status, $page);
    }
}
