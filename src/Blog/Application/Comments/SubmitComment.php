<?php

declare(strict_types=1);

namespace App\Blog\Application\Comments;

use App\Blog\Contracts\PostMissing;
use App\Blog\Domain\Comment;
use App\Blog\Domain\CommentRepository;
use App\Blog\Domain\PostRepository;
use App\Blog\Domain\PostStatus;

final readonly class SubmitComment
{
    public function __construct(
        private CommentRepository $comments,
        private PostRepository $posts,
        private ?ManageCommentSettings $settings = null,
    ) {
    }

    public function __invoke(string $postId, string $authorId, string $authorName, string $body): CommentView
    {
        $post = $this->posts->find($postId);
        if (null === $post || PostStatus::Published !== $post->getStatus()) {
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
