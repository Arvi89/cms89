<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Blocks;

use App\Blog\Application\PostFeedSettings;
use App\Content\Contracts\PaginatedBlockType;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.document_block_type')]
final readonly class BlogPostsBlockType implements PaginatedBlockType
{
    public function name(): string
    {
        return 'blog.posts';
    }

    public function maxInstances(): int
    {
        return 10;
    }

    public function hasPagination(array $settings): bool
    {
        return $settings['showPagination'] ?? true;
    }

    public function normalize(array $settings): array
    {
        return PostFeedSettings::normalize($settings);
    }
}
