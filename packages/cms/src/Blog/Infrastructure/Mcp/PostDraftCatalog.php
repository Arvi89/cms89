<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Mcp;

use Cms89\Cms\Mcp\Contracts\DraftCatalog;
use Cms89\Cms\Shared\Persistence\LikePattern;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.mcp_draft_catalog')]
final readonly class PostDraftCatalog implements DraftCatalog
{
    public function __construct(private Connection $db)
    {
    }

    public function type(): string
    {
        return 'post';
    }

    public function search(string $query, int $offset, int $limit): array
    {
        // PostgreSQL lowercases unquoted aliases.
        $as = $this->db->getDatabasePlatform()->quoteSingleIdentifier(...);
        $q = $this->db->createQueryBuilder()->from('blog_posts');
        if ('' !== $query) {
            $q->where("LOWER(title) LIKE :query ESCAPE '!' OR LOWER(slug) LIKE :query ESCAPE '!'")->setParameter('query', LikePattern::contains(mb_strtolower($query)));
        }
        $total = (int) (clone $q)->select('COUNT(*)')->executeQuery()->fetchOne();
        $rows = $q->select('id', 'title', 'slug', 'status', 'draft_version AS version', 'updated_at AS '.$as('updatedAt'))->orderBy('updated_at', 'DESC')->addOrderBy('id', 'ASC')->setFirstResult($offset)->setMaxResults($limit)->executeQuery()->fetchAllAssociative();
        foreach ($rows as &$row) {
            $row['version'] = (int) $row['version'];
        }

        return ['items' => $rows, 'total' => $total, 'offset' => $offset, 'limit' => $limit];
    }

    public function slugInUse(string $slug): bool
    {
        return false !== $this->db->fetchOne('SELECT 1 FROM blog_posts WHERE slug = ? OR published_slug = ?', [$slug, $slug]);
    }
}
