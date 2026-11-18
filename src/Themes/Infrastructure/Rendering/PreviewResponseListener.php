<?php

declare(strict_types=1);

namespace App\Themes\Infrastructure\Rendering;

use App\Themes\Contracts\CurrentTheme;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\ResponseEvent;

#[AsEventListener(priority: -128)]
final readonly class PreviewResponseListener
{
    public function __construct(private CurrentTheme $current)
    {
    }

    public function __invoke(ResponseEvent $event): void
    {
        if (!$event->isMainRequest() || !$event->getRequest()->query->has('theme_preview') || !str_contains($event->getResponse()->headers->get('Content-Type', ''), 'text/html')) {
            return;
        }
        if (!$this->current->get()->preview) {
            return;
        }
        $event->getResponse()->setPrivate();
        $event->getResponse()->headers->addCacheControlDirective('no-store');
        $event->getResponse()->headers->set('X-Robots-Tag', 'noindex, nofollow');
    }
}
