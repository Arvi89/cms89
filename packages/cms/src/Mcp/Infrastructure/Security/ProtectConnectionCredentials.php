<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Infrastructure\Security;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\HttpKernel\Profiler\Profiler;

/**
 * Tokens must not survive in a development profiler snapshot: a newly issued one in a response,
 * or a bearer token in the headers of a request to the MCP endpoint.
 */
#[AsEventListener(event: KernelEvents::REQUEST, priority: 64)]
final readonly class ProtectConnectionCredentials
{
    public function __construct(#[Autowire(service: 'profiler')] private ?Profiler $profiler = null)
    {
    }

    public function __invoke(RequestEvent $event): void
    {
        $request = $event->getRequest();
        $path = $request->getPathInfo();
        if (($request->isMethod('POST') && in_array($path, ['/admin/connections', '/oauth/token'], true)) || 1 === preg_match('#^/mcp(?:/|$)#', $path)) {
            $this->profiler?->disable();
        }
    }
}
