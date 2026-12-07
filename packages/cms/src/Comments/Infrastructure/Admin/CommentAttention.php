<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Infrastructure\Admin;

use Cms89\Cms\Admin\Contracts\AttentionItem;
use Cms89\Cms\Admin\Contracts\AttentionProvider;
use Cms89\Cms\Comments\Application\CommentReviewQueue;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('cms89.admin_attention')]
final readonly class CommentAttention implements AttentionProvider
{
    public function __construct(private CommentReviewQueue $comments)
    {
    }

    public function items(): array
    {
        $count = $this->comments->count();

        return 0 === $count ? [] : [new AttentionItem(
            'comments.review', 'Comments', $count, 'admin_comments',
            ['status' => 'review'], 'Pending approval and moderation concerns.',
        )];
    }
}
