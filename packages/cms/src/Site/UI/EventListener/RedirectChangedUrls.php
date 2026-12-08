<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\EventListener;

use Cms89\Cms\Site\Application\ResolveUrlRedirect;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

#[AsEventListener(priority: 10)]
final readonly class RedirectChangedUrls
{
    public function __construct(private ResolveUrlRedirect $resolve)
    {
    }

    public function __invoke(ExceptionEvent $event): void
    {
        $request = $event->getRequest();
        $exception = $event->getThrowable();
        if (!$event->isMainRequest() || !in_array($request->getMethod(), ['GET', 'HEAD'], true)
            || !$exception instanceof HttpExceptionInterface || Response::HTTP_NOT_FOUND !== $exception->getStatusCode()) {
            return;
        }
        $path = $request->getPathInfo();
        $pageSlug = $request->attributes->get('pageSlug');
        // Blog routes name no page: their page's old address is the first segment, like blog in /blog/my-post.
        $target = ($this->resolve)($path, is_string($pageSlug) ? $pageSlug : explode('/', $path, 3)[1]);
        if (null === $target) {
            return;
        }
        if (null !== ($query = $request->getQueryString())) {
            $target .= (str_contains($target, '?') ? '&' : '?').$query;
        }
        $event->setResponse(new RedirectResponse($target, Response::HTTP_MOVED_PERMANENTLY, ['Cache-Control' => 'private, no-store']));
    }
}
