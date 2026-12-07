<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts;

/** Trusted installed plugins use this contract; public routes still require authorization. */
interface CommentModeration
{
    public function get(string $id): ?CommentSnapshot;

    /** @param list<string> $ids
     *
     * @return array<string, CommentSnapshot> snapshots keyed by comment ID
     */
    public function forIds(array $ids): array;

    /** Return false if a human or another worker changed the comment in the meantime. */
    public function hold(string $id, int $expectedVersion): bool;
}
