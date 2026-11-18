<?php

declare(strict_types=1);

namespace App\Blog\Application;

use App\Blog\Contracts\PostMissing;
use App\Blog\Domain\PostRepository;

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
