<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Presentation;

use Cms89\Cms\Comments\Contracts\CommentReviewProvider;
use Cms89\Cms\Comments\Contracts\CommentReviewSummary;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

final readonly class CommentReviews
{
    /** @param iterable<CommentReviewProvider> $providers */
    public function __construct(#[AutowireIterator('app.comment_review_provider')] private iterable $providers)
    {
    }

    /**
     * @param list<string> $ids
     *
     * @return array<string, list<CommentReviewSummary>>
     */
    public function forComments(array $ids): array
    {
        $reviews = [];
        foreach ($this->providers as $provider) {
            foreach ($provider->summaries($ids) as $id => $summary) {
                if (in_array($id, $ids, true)) {
                    $reviews[$id][] = $summary;
                }
            }
        }

        return $reviews;
    }
}
