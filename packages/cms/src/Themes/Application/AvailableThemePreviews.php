<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\ThemePreviewTarget;
use Cms89\Cms\Themes\Contracts\ThemePreviewTargetProvider;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AsAlias(ThemePreviewTargets::class)]
final readonly class AvailableThemePreviews implements ThemePreviewTargets
{
    /** @param iterable<ThemePreviewTargetProvider> $providers */
    public function __construct(
        private UrlGeneratorInterface $urls,
        #[AutowireIterator('app.theme_preview_targets')] private iterable $providers,
    ) {
    }

    public function all(): array
    {
        $targets = [new ThemePreviewTarget('home', 'Homepage', $this->urls->generate('cms89_home'))];
        $seen = ['home' => true];
        foreach ($this->providers as $provider) {
            foreach ($provider->targets() as $target) {
                if (isset($seen[$target->id]) || '' === trim($target->id) || '' === trim($target->label)
                    || !str_starts_with($target->url, '/') || str_starts_with($target->url, '//')
                    || preg_match('/[\x00-\x20\x7f\\\\]/', $target->url)) {
                    continue;
                }
                $seen[$target->id] = true;
                $targets[] = $target;
            }
        }

        return $targets;
    }
}
