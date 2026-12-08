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
        if (!$event->isMainRequest() || !in_array($request->getMethod(), ['GET', 'HEAD', 'POST'], true)
            || !$exception instanceof HttpExceptionInterface || Response::HTTP_NOT_FOUND !== $exception->getStatusCode()) {
            return;
        }
        $pageSlug = $request->attributes->get('pageSlug');
        $target = ($this->resolve)($request->getPathInfo(), is_string($pageSlug) ? $pageSlug : null);
        if (null === $target) {
            return;
        }
        if (null !== ($query = $request->getQueryString())) {
            $target .= (str_contains($target, '?') ? '&' : '?').$query;
        }
        // A form sent to an old address, such as a page's contact form opened before the page moved,
        // follows it with what was written: browsers send a POST again after 308, not after 301.
        $status = $request->isMethod('POST') ? Response::HTTP_PERMANENTLY_REDIRECT : Response::HTTP_MOVED_PERMANENTLY;
        $event->setResponse(new RedirectResponse($target, $status, ['Cache-Control' => 'private, no-store']));
    }
}
