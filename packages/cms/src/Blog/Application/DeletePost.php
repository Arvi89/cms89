<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Application;

use Cms89\Cms\Blog\Contracts\PostMissing;
use Cms89\Cms\Blog\Domain\PostRepository;

final readonly class DeletePost
{
    public function __construct(private PostRepository $posts)
    {
    }

    public function __invoke(string $id, int $version): void
    {
        $post = $this->posts->find($id) ?? throw new PostMissing();
        EditPosts::expect($post, $version);
        $this->posts->remove($post);
    }
}
