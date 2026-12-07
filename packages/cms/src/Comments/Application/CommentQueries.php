<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

use Cms89\Cms\Blog\Contracts\PostReferences;
use Cms89\Cms\Comments\Domain\Comment;
use Cms89\Cms\Comments\Domain\CommentRepository;
use Cms89\Cms\Comments\Domain\CommentStatus;
use Cms89\Cms\Identity\Contracts\PublicUsernames;
use Cms89\Cms\Shared\Error\UserFacingError;

final readonly class CommentQueries
{
    public function __construct(
        private CommentRepository $comments,
        private PostReferences $posts,
        private PublicUsernames $authors,
        private CommentReviewQueue $reviewQueue,
    ) {
    }

    public function one(string $id): CommentView
    {
        $comment = $this->comments->find($id) ?? throw new CommentMissing();

        return $this->views([$comment])[0];
    }

    public function approved(string $postId, int $page = 1, int $perPage = 20): CommentPage
    {
        self::pagination($page, $perPage);
        if (!$this->published($postId)) {
            return new CommentPage([], 0, $page, $perPage);
        }
        $items = $this->comments->approved($postId, ($page - 1) * $perPage, $perPage);

        return new CommentPage(
            $this->views($items, true),
            $this->comments->approvedCount($postId), $page, $perPage,
        );
    }

    public function pendingForAuthor(string $postId, string $authorId, int $limit = 20): CommentPage
    {
        self::pagination(1, $limit);
        if (!preg_match('/^[a-f0-9]{32}$/D', $postId) || !preg_match('/^[a-f0-9]{32}$/D', $authorId)) {
            throw new UserFacingError('Invalid comment identity.');
        }
        if (!$this->published($postId)) {
            return new CommentPage([], 0, 1, $limit);
        }

        return new CommentPage(
            $this->views($this->comments->pendingForAuthor($postId, $authorId, $limit), true),
            $this->comments->pendingForAuthorCount($postId, $authorId), 1, $limit,
        );
    }

    public function moderation(string $status = 'review', int $page = 1, int $perPage = 20): CommentPage
    {
        self::pagination($page, $perPage);
        if ('review' === $status) {
            $items = $this->reviewQueue->page(($page - 1) * $perPage, $perPage);

            return new CommentPage($this->views($items), $this->reviewCount(), $page, $perPage);
        }
        $filter = 'all' === $status ? null : CommentStatus::tryFrom($status);
        if ('all' !== $status && null === $filter) {
            throw new UserFacingError('Choose a valid comment status.');
        }
        $items = $this->comments->moderation($filter, ($page - 1) * $perPage, $perPage);

        return new CommentPage(
            $this->views($items),
            $this->comments->moderationCount($filter), $page, $perPage,
        );
    }

    public function byAuthor(string $authorId, int $page = 1, int $perPage = 20): CommentPage
    {
        self::pagination($page, $perPage);
        if (!preg_match('/^[a-f0-9]{32}$/D', $authorId)) {
            throw new UserFacingError('Invalid comment identity.');
        }
        $items = $this->comments->byAuthor($authorId, ($page - 1) * $perPage, $perPage);

        return new CommentPage(
            $this->views($items, true),
            $this->comments->byAuthorCount($authorId), $page, $perPage,
        );
    }

    /** @return array<string, int> */
    public function counts(): array
    {
        return $this->comments->counts() + ['review' => $this->reviewCount()];
    }

    private function reviewCount(): int
    {
        return $this->reviewQueue->count();
    }

    /** @param list<Comment> $items
     *
     * @return list<CommentView>
     */
    private function views(array $items, bool $public = false): array
    {
        $usernames = $this->authors->forIds(array_values(array_unique(array_map(static fn (Comment $comment): string => $comment->getAuthorId(), $items))));
        $posts = $this->posts->forIds(array_values(array_unique(array_map(static fn (Comment $comment): string => $comment->getPostId(), $items))));

        return array_map(static fn (Comment $comment): CommentView => CommentViews::view(
            $comment, $posts[$comment->getPostId()] ?? null, $public,
            $usernames[$comment->getAuthorId()] ?? null,
        ), $items);
    }

    /** Comments on a post that is not live stay hidden, even from their authors. */
    private function published(string $postId): bool
    {
        return ($this->posts->forIds([$postId])[$postId] ?? null)?->isPublished() ?? false;
    }

    private static function pagination(int $page, int $perPage): void
    {
        if ($page < 1 || $page > 100000 || $perPage < 1 || $perPage > 100) {
            throw new UserFacingError('Choose a valid comment page and page size.');
        }
    }
}
