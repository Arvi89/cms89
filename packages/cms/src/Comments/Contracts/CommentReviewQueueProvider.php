<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts;

/** Optional extension: contributes comments needing a human decision to the shared queue.
 * Tag implementations with comments.review_queue_provider.
 */
interface CommentReviewQueueProvider
{
    /** Comment IDs only; the host excludes missing, spam and trashed comments.
     *
     * @return iterable<string>
     */
    public function commentIds(): iterable;
}
