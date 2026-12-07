<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

use Symfony\Component\HttpFoundation\Request;

/** Adds a discussion, such as comments, below every published post. */
interface PostDiscussion
{
    /** Returns the HTML shown below the post. The request carries the page query and any form the visitor just sent. */
    public function render(PostReference $post, Request $request): string;
}
