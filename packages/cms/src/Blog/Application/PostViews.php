<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Application;

use Cms89\Cms\Blog\Contracts\EditorPost;
use Cms89\Cms\Blog\Contracts\PostMissing;
use Cms89\Cms\Blog\Domain\Post;
use Cms89\Cms\Blog\Domain\PostStatus;

final class PostViews
{
    public static function editor(Post $post): EditorPost
    {
        return new EditorPost(
            $post->getId(), $post->getTitle(), $post->getSlug(), $post->getDocument(),
            $post->getVersion(), $post->getStatus()->value, $post->hasUnpublishedChanges(),
            $post->getPublishedSlug(), $post->getUpdatedAt()->format(DATE_ATOM),
            $post->isShowTitle(), $post->isShowDate(), $post->getExcerpt(), $post->getFeaturedImage(),
            $post->getTaxonomyIds(), $post->getSeo(), $post->getReading(),
        );
    }

    public static function published(Post $post): PublishedPost
    {
        if (PostStatus::Published !== $post->getStatus()
            || null === $post->getPublishedTitle() || null === $post->getPublishedSlug()
            || null === $post->getPublishedDocument() || null === $post->getPublishedAt()) {
            throw new PostMissing();
        }
        $excerpt = $post->getPublishedExcerpt() ?? '';
        if ('' === $excerpt) {
            $text = trim(preg_replace('/\s+/u', ' ', $post->getPublishedText() ?? '') ?? '');
            $excerpt = mb_strlen($text) > 220 ? mb_substr($text, 0, 219).'…' : $text;
        }

        return new PublishedPost(
            $post->getId(), $post->getPublishedTitle(), $post->getPublishedSlug(),
            $post->getPublishedDocument(), $excerpt, $post->getPublishedAt(),
            $post->isPublishedShowTitle(), $post->isPublishedShowDate(), $post->getPublishedFeaturedImage(),
            $post->getPublishedTaxonomyIds(), $post->getPublishedSeo(), $post->getPublishedReading(),
            $post->getPublishedExcerpt() ?? '',
        );
    }
}
