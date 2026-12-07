<?php

declare(strict_types=1);

namespace App\Tests\Themes\Application;

use Cms89\Cms\Themes\Application\AvailableThemePreviews;
use Cms89\Cms\Themes\Contracts\ThemePreviewTarget;
use Cms89\Cms\Themes\Contracts\ThemePreviewTargetProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Routing\Generator\UrlGenerator;
use Symfony\Component\Routing\RequestContext;
use Symfony\Component\Routing\Route;
use Symfony\Component\Routing\RouteCollection;

final class AvailableThemePreviewsTest extends KernelTestCase
{
    public function testRegistryKeepsHomepageAndUniqueSafeLocalProviderTargets(): void
    {
        $routes = new RouteCollection();
        $routes->add('cms89_home', new Route('/'));
        $provider = new class implements ThemePreviewTargetProvider {
            public function targets(): array
            {
                return [
                    new ThemePreviewTarget('home', 'Override homepage', '/elsewhere'),
                    new ThemePreviewTarget('story', 'Published story', '/blog/story?view=full#article'),
                    new ThemePreviewTarget('story', 'Duplicate ID', '/blog/other'),
                    new ThemePreviewTarget('absolute', 'External', 'https://external.test/'),
                    new ThemePreviewTarget('relative', 'Relative', 'blog/story'),
                    new ThemePreviewTarget('protocol', 'Protocol relative', '//external.test/'),
                    new ThemePreviewTarget('backslash', 'Backslash', '/\\external.test/'),
                    new ThemePreviewTarget('control', 'Control', "/blog/story\n"),
                    new ThemePreviewTarget('space', 'Space', '/blog/ story'),
                    new ThemePreviewTarget('', 'Missing ID', '/blog/story'),
                    new ThemePreviewTarget('label', '', '/blog/story'),
                ];
            }
        };
        $registry = new AvailableThemePreviews(new UrlGenerator($routes, new RequestContext()), [$provider]);
        $targets = $registry->all();

        self::assertSame(['home', 'story'], array_column($targets, 'id'));
        self::assertSame(['Homepage', 'Published story'], array_column($targets, 'label'));
        self::assertSame(['/', '/blog/story?view=full#article'], array_column($targets, 'url'));
    }
}
