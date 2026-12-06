<?php

declare(strict_types=1);

namespace App\Comments\Application;

use App\Blog\Contracts\PostMissing;
use App\Blog\Contracts\PostReferences;
use App\Comments\Domain\Comment;
use App\Comments\Domain\CommentRepository;

final readonly class SubmitComment
{
    public function __construct(
        private CommentRepository $comments,
        private PostReferences $posts,
        private ?ManageCommentSettings $settings = null,
    ) {
    }

    public function __invoke(string $postId, string $authorId, string $authorName, string $body): CommentView
    {
        $post = $this->posts->forIds([$postId])[$postId] ?? null;
        if (null === $post || !$post->isPublished()) {
            throw new PostMissing();
        }
        $comment = new Comment($postId, $authorId, $authorName, $body);
        if (false === $this->settings?->get()->requireApproval) {
            $comment->moderate('approve');
        }
        $this->comments->save($comment);

        return CommentViews::view($comment, $post, true);
    }
}
