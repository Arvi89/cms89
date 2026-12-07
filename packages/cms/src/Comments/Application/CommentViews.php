<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

use Cms89\Cms\Blog\Contracts\PostReference;
use Cms89\Cms\Comments\Domain\Comment;

final class CommentViews
{
    public static function view(
        Comment $comment,
        ?PostReference $post,
        bool $public = false,
        ?string $authorName = null,
    ): CommentView {
        return new CommentView(
            $comment->getId(), $comment->getPostId(),
            null === $post ? '[Deleted post]' : ($public ? ($post->publishedTitle ?? '') : $post->title),
            $post?->slug,
            $comment->getAuthorId(), $authorName ?? $comment->getAuthorName(), $comment->getBody(),
            $comment->getStatus()->value, $comment->getVersion(),
            $comment->getCreatedAt(), $comment->getUpdatedAt(),
        );
    }
}
