<?php

declare(strict_types=1);

namespace Cms89\Cms\Shared\Http;

use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpKernel\KernelEvents;

/**
 * Baseline browser protections for every response.
 *
 * Pages may only be framed by this site (theme and draft previews still work), which
 * stops clickjacking of admin and member actions; CSRF tokens do not cover that.
 * Headers a controller already chose are kept, and an existing Content-Security-Policy
 * only gains frame-ancestors when it does not decide framing itself.
 */
#[AsEventListener(event: KernelEvents::RESPONSE, priority: -1024)]
final readonly class SecurityHeaders
{
    public const FRAME_ANCESTORS = "frame-ancestors 'self'";

    public function __invoke(ResponseEvent $event): void
    {
        if (!$event->isMainRequest()) {
            return;
        }
        $headers = $event->getResponse()->headers;
        foreach ([
            'X-Content-Type-Options' => 'nosniff',
            'X-Frame-Options' => 'SAMEORIGIN',
            'Referrer-Policy' => 'strict-origin-when-cross-origin',
        ] as $name => $value) {
            if (!$headers->has($name)) {
                $headers->set($name, $value);
            }
        }

        $policy = trim((string) $headers->get('Content-Security-Policy'), " \t;");
        if ('' === $policy) {
            $headers->set('Content-Security-Policy', self::FRAME_ANCESTORS);
        } elseif (1 !== preg_match('/(?:^|;)\s*frame-ancestors(?:\s|;|$)/i', $policy)) {
            $headers->set('Content-Security-Policy', $policy.'; '.self::FRAME_ANCESTORS);
        }
    }
}
