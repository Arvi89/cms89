<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\UI\EventListener;

use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\KernelEvents;
use Twig\Error\RuntimeError;

/** Twig wraps block pagination's 404; retain its HTTP meaning at the kernel boundary. */
#[AsEventListener(event: KernelEvents::EXCEPTION, priority: 64)]
final readonly class PreserveBlockHttpStatus
{
    public function __invoke(ExceptionEvent $event): void
    {
        $error = $event->getThrowable();
        if (!$error instanceof RuntimeError) {
            return;
        }
        while (null !== $previous = $error->getPrevious()) {
            if ($previous instanceof HttpExceptionInterface) {
                $event->setThrowable($previous);

                return;
            }
            $error = $previous;
        }
    }
}
