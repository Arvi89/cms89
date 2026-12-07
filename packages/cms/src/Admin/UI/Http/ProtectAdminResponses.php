<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\UI\Http;

use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpKernel\KernelEvents;

#[AsEventListener(event: KernelEvents::RESPONSE, priority: -1200)]
final readonly class ProtectAdminResponses
{
    public function __invoke(ResponseEvent $event): void
    {
        if ($event->isMainRequest() && str_starts_with((string) $event->getRequest()->attributes->get('_route'), 'admin_')) {
            $event->getResponse()->setPrivate();
            $event->getResponse()->headers->addCacheControlDirective('no-store');
        }
    }
}
