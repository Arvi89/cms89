<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Routing;

use Cms89\Cms\Content\Contracts\PageAddressPolicy;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Routing\RouterInterface;

/**
 * Posts, categories and tags live under the Blog page's address, after every fixed route. So the blog
 * cannot move to an address that a fixed route starts with, such as /search or a plugin's /directory:
 * that route would hide the blog's own pages.
 */
#[AsAlias(PageAddressPolicy::class)]
final readonly class BlogAddressPolicy implements PageAddressPolicy
{
    public function __construct(private RouterInterface $router)
    {
    }

    public function check(string $slug, string $routeKey): void
    {
        if (BlogAddress::PAGE !== $routeKey) {
            return;
        }
        foreach ($this->router->getRouteCollection() as $route) {
            if (str_starts_with($route->getPath().'/', '/'.$slug.'/')) {
                throw new UserFacingError(sprintf('Another part of the site already uses /%s. Choose another URL for the blog.', $slug));
            }
        }
    }
}
