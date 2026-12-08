<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Routing;

use Cms89\Cms\Blog\Contracts\BlogRoutes;
use Symfony\Component\DependencyInjection\Attribute\AsDecorator;
use Symfony\Component\DependencyInjection\Attribute\AutowireDecorated;
use Symfony\Component\Routing\RequestContext;

/**
 * Gives every generated blog URL the blog's current address, like the router does for _locale.
 * It is read only when a URL is generated, so requests, commands and workers all get it.
 */
#[AsDecorator('router.request_context')]
final class BlogRequestContext extends RequestContext
{
    public function __construct(#[AutowireDecorated] RequestContext $inner, private readonly BlogAddress $address)
    {
        parent::__construct(
            $inner->getBaseUrl(), $inner->getMethod(), $inner->getHost(), $inner->getScheme(), $inner->getHttpPort(),
            $inner->getHttpsPort(), $inner->getPathInfo(), $inner->getQueryString(), $inner->getParameters(),
        );
    }

    /** @return array<string, mixed> */
    public function getParameters(): array
    {
        return parent::getParameters() + [BlogRoutes::PARAMETER => $this->address->current()];
    }

    public function getParameter(string $name): mixed
    {
        return BlogRoutes::PARAMETER === $name && !parent::hasParameter($name) ? $this->address->current() : parent::getParameter($name);
    }

    public function hasParameter(string $name): bool
    {
        return BlogRoutes::PARAMETER === $name || parent::hasParameter($name);
    }
}
