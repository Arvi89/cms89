<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

/** Shows a published post's public page, for modules that handle forms sent from it. */
interface PostPages
{
    /** @throws PostMissing when no published post has this address */
    public function render(string $slug, Request $request, Response $response = new Response()): Response;
}
