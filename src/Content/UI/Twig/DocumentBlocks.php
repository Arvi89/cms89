<?php

declare(strict_types=1);

namespace App\Content\UI\Twig;

use App\Content\Application\DynamicBlocks;
use App\Media\Contracts\ExternalEmbed;
use App\Media\Contracts\ExternalVideo;
use App\Shared\Error\UserFacingError;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Twig\Attribute\AsTwigFunction;
use Twig\Environment;

final readonly class DocumentBlocks
{
    public function __construct(private DynamicBlocks $blocks)
    {
    }

    #[AsTwigFunction('document_block', isSafe: ['html'])]
    public function render(Environment $twig, string $name, array $settings, array $context = []): string
    {
        $view = $this->blocks->present($name, $settings, $context);

        return null === $view ? '' : $twig->render($view->template, $view->parameters);
    }

    #[AsTwigFunction('document_context')]
    public function context(array $document, array $context = []): array
    {
        $hasPagination = $this->blocks->hasPagination($document);
        if (($context['pageNumber'] ?? 1) > 1 && !$hasPagination) {
            throw new NotFoundHttpException();
        }

        return [...$context, 'hasPagination' => $hasPagination];
    }

    #[AsTwigFunction('composer_embed')]
    public function embed(string $source): ?array
    {
        try {
            return (array) ExternalEmbed::fromUrl($source);
        } catch (UserFacingError) {
            return null;
        }
    }

    #[AsTwigFunction('video_embed_url')]
    public function videoEmbedUrl(string $source): string
    {
        try {
            return ExternalVideo::fromUrl($source)->embedUrl;
        } catch (UserFacingError) {
            return '';
        }
    }
}
