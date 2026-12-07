<?php

declare(strict_types=1);

namespace Cms89\Cms\Shared\Http;

use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\Security\Http\Exception\InvalidCsrfTokenException;

/**
 * #[IsCsrfTokenValid] reports a bad token as an authentication failure, which the firewall
 * answers with a redirect to the login page. A signed-in editor with a stale token, and any
 * fetch() caller, needs a 403 instead. Runs just before the firewall's listener (priority 1).
 */
#[AsEventListener(event: KernelEvents::EXCEPTION, priority: 2)]
final readonly class CsrfFailureAsForbidden
{
    public function __invoke(ExceptionEvent $event): void
    {
        $error = $event->getThrowable();
        if ($error instanceof InvalidCsrfTokenException) {
            $event->setThrowable(new AccessDeniedHttpException('Invalid CSRF token. Reload the page and try again.', $error));
        }
    }
}
