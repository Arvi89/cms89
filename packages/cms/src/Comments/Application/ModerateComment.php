<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

use Cms89\Cms\Blog\Contracts\PostReferences;
use Cms89\Cms\Comments\Domain\CommentRepository;

final readonly class ModerateComment
{
    public function __construct(private CommentRepository $comments, private PostReferences $posts)
    {
    }

    public function __invoke(string $id, int $version, string $action): CommentView
    {
        $comment = $this->comments->find($id) ?? throw new CommentMissing();
        if ($comment->getVersion() !== $version) {
            throw new CommentConflict();
        }
        if ('confirm' === $action) {
            $comment->confirmReview();
            $this->comments->confirmReview($comment);
        } else {
            $comment->moderate($action);
            $this->comments->save($comment);
        }

        return CommentViews::view($comment, $this->posts->forIds([$comment->getPostId()])[$comment->getPostId()] ?? null);
    }
}
