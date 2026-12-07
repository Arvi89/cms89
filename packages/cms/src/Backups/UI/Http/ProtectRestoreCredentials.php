<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\UI\Http;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\HttpKernel\Profiler\Profiler;

#[AsEventListener(event: KernelEvents::REQUEST, priority: 64)]
final readonly class ProtectRestoreCredentials
{
    public function __construct(#[Autowire(service: 'profiler')] private ?Profiler $profiler = null)
    {
    }

    public function __invoke(RequestEvent $event): void
    {
        $request = $event->getRequest();
        if ($event->isMainRequest() && $request->isMethod('POST')
            && preg_match('~\A/admin/backups/review/[a-f0-9]{32}/?\z~', rawurldecode($request->getPathInfo()))) {
            $this->profiler?->disable();
        }
    }
}
