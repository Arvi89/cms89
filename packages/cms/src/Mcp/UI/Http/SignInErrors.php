<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI\Http;

use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\KernelEvents;

/**
 * Apps read errors from the registration and token endpoints as OAuth JSON, including
 * a body Symfony could not map (wrong content type, wrong field types).
 */
#[AsEventListener(event: KernelEvents::EXCEPTION)]
final readonly class SignInErrors
{
    private const array ROUTES = ['cms89_oauth_register' => 'invalid_client_metadata', 'cms89_oauth_token' => 'invalid_request'];

    public function __invoke(ExceptionEvent $event): void
    {
        $error = self::ROUTES[$event->getRequest()->attributes->get('_route')] ?? null;
        $exception = $event->getThrowable();
        if (null === $error || !$exception instanceof HttpExceptionInterface || $exception->getStatusCode() >= 500) {
            return;
        }
        $status = 405 === $exception->getStatusCode() ? 405 : 400;
        $event->setResponse(new JsonResponse(['error' => $error, 'error_description' => 'The request is missing a parameter or is not in the expected format.'], $status, ['Cache-Control' => 'no-store'] + $exception->getHeaders()));
    }
}
