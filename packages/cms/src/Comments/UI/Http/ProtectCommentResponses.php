<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Cms89\Cms\Identity\Contracts\CurrentIdentity;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpKernel\KernelEvents;

/** Account-specific discussion content must never enter a shared or browser cache. */
#[AsEventListener(event: KernelEvents::RESPONSE, priority: -1200)]
final readonly class ProtectCommentResponses
{
    public function __construct(private CurrentIdentity $identity)
    {
    }

    public function __invoke(ResponseEvent $event): void
    {
        if (!$event->isMainRequest() || !in_array($event->getRequest()->attributes->get('_route'), ['blog_post', 'blog_comment_submit', 'member_comments'], true)) {
            return;
        }
        $response = $event->getResponse();
        $response->setVary('Cookie', false);
        if (null !== $this->identity->id()) {
            $response->setPrivate();
            $response->headers->addCacheControlDirective('no-store');
        }
    }
}
