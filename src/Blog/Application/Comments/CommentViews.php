<?php

declare(strict_types=1);

namespace App\Blog\Application\Comments;

use App\Blog\Domain\Comment;
use App\Blog\Domain\Post;
use App\Blog\Domain\PostStatus;

final class CommentViews
{
    public static function view(
        Comment $comment,
        ?Post $post,
        bool $public = false,
        ?string $authorName = null,
    ): CommentView {
        $published = null !== $post && PostStatus::Published === $post->getStatus();

        return new CommentView(
            $comment->getId(), $comment->getPostId(),
            null === $post ? '[Deleted post]' : ($public ? ($post->getPublishedTitle() ?? '') : $post->getTitle()),
            $published ? $post->getPublishedSlug() : null,
            $comment->getAuthorId(), $authorName ?? $comment->getAuthorName(), $comment->getBody(),
            $comment->getStatus()->value, $comment->getVersion(),
            $comment->getCreatedAt(), $comment->getUpdatedAt(),
        );
    }
}
