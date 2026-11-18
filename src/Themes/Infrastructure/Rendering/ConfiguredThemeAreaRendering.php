<?php

declare(strict_types=1);

namespace App\Themes\Infrastructure\Rendering;

use App\Themes\Contracts\CurrentTheme;
use App\Themes\Contracts\PageSidebarContext;
use App\Themes\Contracts\SidebarBlockRenderer;
use App\Themes\Contracts\SidebarBlockTypes;
use App\Themes\Contracts\ThemeAreaRendering;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\DependencyInjection\Attribute\AutowireServiceClosure;
use Twig\Environment;

#[AsAlias(ThemeAreaRendering::class)]
final class ConfiguredThemeAreaRendering implements ThemeAreaRendering
{
    private array $rendering = [];

    /** @param iterable<SidebarBlockRenderer> $renderers */
    public function __construct(
        private readonly CurrentTheme $current,
        private readonly SidebarBlockTypes $types,
        #[AutowireIterator('app.sidebar_block_renderer')] private readonly iterable $renderers,
        #[AutowireServiceClosure('twig')] private readonly \Closure $twig,
        private readonly LoggerInterface $logger,
        private readonly ?PageSidebarContext $sidebars = null,
    ) {
    }

    public function render(string $area, array $context = []): string
    {
        $view = $this->current->get();
        $context = [...$context, 'mediaPreview' => $view->preview || ($context['mediaPreview'] ?? false)];
        if (!isset($view->theme->areas[$area]) || isset($this->rendering[$area])) {
            return '';
        }
        $blocks = $view->areas[$area] ?? [];
        $selections = $this->sidebars?->all() ?? [];
        $selection = $selections[$area] ?? null;
        if (($selection['area'] ?? null) === $area) {
            if ('none' === $selection['mode']) {
                return '';
            }
            if ('variation' === $selection['mode']) {
                $blocks = $view->variations[$selection['variationId']]['blocks'] ?? $blocks;
            }
        }
        $this->rendering[$area] = true;
        try {
            $html = '';
            foreach ($blocks as $block) {
                try {
                    $type = $this->types->get($block['type']);
                    $settings = $type->normalize($block['settings']);
                    foreach ($this->renderers as $renderer) {
                        if ($renderer->name() !== $type->name()) {
                            continue;
                        }
                        $presentation = $renderer->present($settings, $context);
                        /** @var Environment $twig */
                        $twig = ($this->twig)();
                        $html .= $twig->render($presentation->template, $presentation->parameters);
                        break;
                    }
                } catch (\Throwable $error) {
                    $this->logger->error('A sidebar block could not render.', ['theme' => $view->theme->id, 'area' => $area, 'exception' => $error]);
                    if ($view->preview) {
                        $html .= '<p class="theme-preview-error" role="alert">A sidebar block could not render. Check its settings before publishing.</p>';
                    }
                }
            }

            return '' === $html ? '' : '<div class="theme-area" data-theme-area="'.htmlspecialchars($area, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8').'">'.$html.'</div>';
        } finally {
            unset($this->rendering[$area]);
        }
    }
}
