<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Persistence;

use Cms89\Cms\Blog\Domain\Post;
use Cms89\Cms\Blog\Domain\PostStatus;
use Cms89\Cms\Shared\Error\UserFacingError;
use Doctrine\DBAL\Connection;

final readonly class PostTaxonomyReferences
{
    public function __construct(private Connection $connection)
    {
    }

    public function replace(Post $post): void
    {
        $draft = $post->getTaxonomyIds();
        $published = PostStatus::Published === $post->getStatus() ? $post->getPublishedTaxonomyIds() : [];
        foreach (array_unique([...$draft, ...$published]) as $id) {
            if (false === $this->connection->executeQuery('SELECT 1 FROM blog_taxonomy_terms WHERE id = ?', [$id])->fetchOne()) {
                throw new UserFacingError('A category or tag no longer exists. Choose another term.');
            }
        }
        $this->remove($post->getId());
        foreach (array_unique([...$draft, ...$published]) as $id) {
            $this->connection->insert('blog_post_taxonomies', [
                'post_id' => $post->getId(), 'term_id' => $id,
                'draft' => (int) in_array($id, $draft, true), 'published' => (int) in_array($id, $published, true),
            ]);
        }
    }

    public function remove(string $id): void
    {
        $this->connection->delete('blog_post_taxonomies', ['post_id' => $id]);
    }
}
