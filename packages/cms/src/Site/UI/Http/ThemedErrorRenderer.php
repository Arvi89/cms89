<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Http;

use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsDecorator;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\DependencyInjection\Attribute\AutowireDecorated;
use Symfony\Component\ErrorHandler\ErrorRenderer\ErrorRendererInterface;
use Symfony\Component\ErrorHandler\Exception\FlattenException;
use Symfony\Component\HttpFoundation\RequestStack;
use Twig\Environment;

/**
 * Shows visitors error pages in the site's live theme instead of Symfony's plain page.
 * The host application's own `templates/bundles/TwigBundle/Exception/` templates still win,
 * debug mode keeps the exception page (except in the /_error/{code} preview), and any
 * failure while rendering the theme (a database outage behind a 500, say) falls back to
 * the plain page.
 */
#[AsDecorator('error_renderer.html')]
final readonly class ThemedErrorRenderer implements ErrorRendererInterface
{
    public function __construct(
        #[AutowireDecorated] private ErrorRendererInterface $inner,
        private Environment $twig,
        private RequestStack $requests,
        #[Autowire('%kernel.debug%')] private bool $debug,
        private ?LoggerInterface $logger = null,
    ) {
    }

    public function render(\Throwable $exception): FlattenException
    {
        $error = FlattenException::createFromThrowable($exception);
        // In debug mode Symfony's /_error/{code} preview sets showException to false.
        $debug = $this->debug && ($this->requests->getCurrentRequest()?->attributes->getBoolean('showException', true) ?? true);
        if ($debug || $this->hostApplicationHasTemplate($error->getStatusCode())) {
            return $this->inner->render($exception);
        }

        try {
            return $error->setAsString($this->twig->render('@site/error.html.twig', [
                'status_code' => $error->getStatusCode(),
                'status_text' => $error->getStatusText(),
            ]));
        } catch (\Throwable $failure) {
            $this->logger?->error('The themed error page could not be rendered.', ['exception' => $failure]);

            return $this->inner->render($exception);
        }
    }

    private function hostApplicationHasTemplate(int $statusCode): bool
    {
        $loader = $this->twig->getLoader();

        return $loader->exists(\sprintf('@Twig/Exception/error%d.html.twig', $statusCode))
            || $loader->exists('@Twig/Exception/error.html.twig');
    }
}
