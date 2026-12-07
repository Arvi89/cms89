<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Media;

use Cms89\Cms\Blog\Domain\Post;
use Cms89\Cms\Blog\Domain\PostMediaReference;
use Cms89\Cms\Blog\Domain\PostStatus;
use Cms89\Cms\Content\Contracts\DocumentFormat;
use Doctrine\DBAL\Connection;

/** Maintained in the post transaction, so media visibility follows its live snapshot. */
final readonly class PostMediaReferences
{
    public function __construct(private Connection $connection, private DocumentFormat $documents)
    {
    }

    public function replace(Post $post): void
    {
        $draft = $this->documents->mediaReferenceIds($post->getDocument());
        $published = PostStatus::Published === $post->getStatus() && null !== $post->getPublishedDocument()
            ? $this->documents->mediaReferenceIds($post->getPublishedDocument()) : [];
        if (null !== $post->getFeaturedImage()) {
            $draft[] = basename($post->getFeaturedImage()['src']);
        }
        if (PostStatus::Published === $post->getStatus() && null !== $post->getPublishedFeaturedImage()) {
            $published[] = basename($post->getPublishedFeaturedImage()['src']);
        }
        if (isset($post->getSeo()['socialImage']['src'])) {
            $draft[] = basename($post->getSeo()['socialImage']['src']);
        }
        if (PostStatus::Published === $post->getStatus() && isset($post->getPublishedSeo()['socialImage']['src'])) {
            $published[] = basename($post->getPublishedSeo()['socialImage']['src']);
        }
        $this->remove($post->getId());
        foreach (array_unique([...$draft, ...$published]) as $assetId) {
            $reference = new PostMediaReference($post->getId(), $assetId, in_array($assetId, $draft, true), in_array($assetId, $published, true));
            $this->connection->insert('blog_media_references', [
                'post_id' => $reference->postId,
                'asset_id' => $reference->assetId,
                'draft' => (int) $reference->draft,
                'published' => (int) $reference->published,
            ]);
        }
    }

    public function remove(string $postId): void
    {
        $this->connection->delete('blog_media_references', ['post_id' => $postId]);
    }
}
