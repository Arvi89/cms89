<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use Cms89\Cms\Themes\Application\RegisteredSidebarBlockTypes;
use Cms89\Cms\Themes\Contracts\CurrentTheme;
use Cms89\Cms\Themes\Contracts\SidebarBlockPresentation;
use Cms89\Cms\Themes\Contracts\SidebarBlockRenderer;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeDesign;
use Cms89\Cms\Themes\Contracts\ThemeView;
use Cms89\Cms\Themes\Infrastructure\Rendering\ConfiguredThemeAreaRendering;
use Cms89\Cms\Themes\Infrastructure\Rendering\SandboxedThemeRendering;
use Cms89\Cms\Themes\Infrastructure\Rendering\ThemeAssets;
use Cms89\Cms\Themes\Infrastructure\Rendering\ThemeSandboxFactory;
use Psr\Log\NullLogger;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Routing\Generator\UrlGenerator;
use Symfony\Component\Routing\RequestContext;
use Symfony\Component\Routing\Route;
use Symfony\Component\Routing\RouteCollection;
use Twig\Environment;
use Twig\Loader\ArrayLoader;

final class ThemeAreaRenderingTest extends KernelTestCase
{
    private string $directory;
    private ThemeAssets $assets;
    private ThemeSandboxFactory $factory;
    private RegisteredSidebarBlockTypes $types;

    protected function setUp(): void
    {
        $this->directory = sys_get_temp_dir().'/cms89-area-render-'.bin2hex(random_bytes(8));
        mkdir($this->directory.'/templates', 0700, true);
        $routes = new RouteCollection();
        $routes->add('cms89_home', new Route('/'));
        $routes->add('theme_asset', new Route('/theme/{id}/{fingerprint}/{path}', requirements: ['path' => '.+']));
        $this->assets = new ThemeAssets(new UrlGenerator($routes, new RequestContext()));
        $this->factory = new ThemeSandboxFactory($this->assets, $this->directory.'/cache');
        $type = $this->createStub(SidebarBlockType::class);
        $type->method('name')->willReturn('test.widget');
        $type->method('label')->willReturn('Test');
        $type->method('normalize')->willReturnCallback(static fn (array $settings): array => $settings);
        $this->types = new RegisteredSidebarBlockTypes([$type]);
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->directory);
        parent::tearDown();
    }

    public function testUnrenderedAndUnknownAreasDoNotRunBlockQueriesOrCreateTwig(): void
    {
        $theme = $this->theme('<main>{{ slots.content }}</main>{{ theme_area("unknown") }}');
        $current = $this->current(new ThemeView($theme, ThemeDesign::defaults(), areas: ['sidebar' => [$this->block('1', 'Hidden')]]));
        $queries = 0;
        $renderer = $this->blockRenderer(static function () use (&$queries): SidebarBlockPresentation {
            ++$queries;

            return new SidebarBlockPresentation('widget', ['title' => 'Hidden']);
        });
        $twigCalls = 0;
        $areas = new ConfiguredThemeAreaRendering($current, $this->types, [$renderer], static function () use (&$twigCalls): Environment {
            ++$twigCalls;

            return new Environment(new ArrayLoader(['widget' => '{{ title }}']));
        }, new NullLogger());
        $rendering = $this->rendering($current, $areas);
        self::assertSame('<main><p>Content</p></main>', $rendering->render('page', [], ['content' => '<p>Content</p>'], 'fallback'));
        self::assertSame('', $areas->render('unknown'));
        self::assertSame(0, $queries);
        self::assertSame(0, $twigCalls);
    }

    public function testThemeAreaRendersOrderedTrustedBlocksWithEscapedTextAndPublicContext(): void
    {
        $theme = $this->theme('<main>{{ slots.content }}</main>{{ theme_area("sidebar") }}');
        $blocks = [$this->block('1', '<script>alert(1)</script>'), $this->block('2', '{{ constant("PHP_VERSION") }}')];
        $current = $this->current(new ThemeView($theme, ThemeDesign::defaults(), areas: ['sidebar' => $blocks]));
        $contexts = [];
        $renderer = $this->blockRenderer(static function (array $settings, array $context) use (&$contexts): SidebarBlockPresentation {
            $contexts[] = $context;

            return new SidebarBlockPresentation('widget', ['title' => $settings['title']]);
        });
        $areas = $this->areaRendering($current, [$renderer]);
        $html = $this->rendering($current, $areas)->render('page', ['page' => ['title' => 'Public page']], ['content' => '<p>Main content</p>'], 'fallback');
        self::assertStringStartsWith('<main><p>Main content</p></main><div class="theme-area" data-theme-area="sidebar">', $html);
        self::assertStringContainsString('<aside>&lt;script&gt;alert(1)&lt;/script&gt;</aside><aside>{{ constant(&quot;PHP_VERSION&quot;) }}</aside>', $html);
        self::assertStringNotContainsString('<script>', $html);
        self::assertStringNotContainsString(PHP_VERSION, $html);
        self::assertSame([['page' => ['title' => 'Public page'], 'mediaPreview' => false], ['page' => ['title' => 'Public page'], 'mediaPreview' => false]], $contexts);
    }

    public function testMediaPreviewContextIsInheritedByEveryThemeArea(): void
    {
        $theme = $this->theme('{{ theme_area("sidebar") }}');
        foreach ([[false, [], false], [false, ['mediaPreview' => true], true], [true, [], true], [true, ['mediaPreview' => false], true]] as [$preview, $context, $expected]) {
            $current = $this->current(new ThemeView($theme, ThemeDesign::defaults(), $preview, areas: ['sidebar' => [$this->block('1', 'Preview')]]));
            $received = [];
            $renderer = $this->blockRenderer(static function (array $settings, array $context) use (&$received): SidebarBlockPresentation {
                $received = $context;

                return new SidebarBlockPresentation('widget', ['title' => $settings['title']]);
            });
            $areas = $this->areaRendering($current, [$renderer]);
            self::assertStringContainsString('<aside>Preview</aside>', $areas->render('sidebar', $context));
            self::assertSame($expected, $received['mediaPreview']);
        }
    }

    public function testRecursiveAreaRenderingStopsAndTheGuardIsReleasedForLaterRenders(): void
    {
        $theme = $this->theme('{{ theme_area("sidebar") }}');
        $current = $this->current(new ThemeView($theme, ThemeDesign::defaults(), areas: ['sidebar' => [$this->block('1', 'Outer')]]));
        $calls = 0;
        $areas = null;
        $renderer = $this->blockRenderer(static function (array $settings) use (&$calls, &$areas): SidebarBlockPresentation {
            ++$calls;
            self::assertSame('', $areas->render('sidebar'));

            return new SidebarBlockPresentation('widget', ['title' => $settings['title']]);
        });
        $areas = $this->areaRendering($current, [$renderer]);
        $rendering = $this->rendering($current, $areas);
        self::assertStringContainsString('<aside>Outer</aside>', $rendering->render('page', [], [], 'fallback'));
        self::assertStringContainsString('<aside>Outer</aside>', $rendering->render('page', [], [], 'fallback'));
        self::assertSame(2, $calls);
    }

    public function testBlockFailuresStayPrivateAndHaveSafeAdminPreviewFeedback(): void
    {
        $theme = $this->theme('{{ theme_area("sidebar") }}');
        $renderer = $this->blockRenderer(static fn (): never => throw new \RuntimeException('<script>private details</script>'));
        foreach ([false, true] as $preview) {
            $current = $this->current(new ThemeView($theme, ThemeDesign::defaults(), $preview, areas: ['sidebar' => [$this->block('1', 'Broken')]]));
            $areas = $this->areaRendering($current, [$renderer]);
            $html = $this->rendering($current, $areas)->render('page', [], [], 'fallback');
            if ($preview) {
                self::assertStringContainsString('role="alert"', $html);
                self::assertStringContainsString('Check its settings', $html);
            } else {
                self::assertSame('', $html);
            }
            self::assertStringNotContainsString('private details', $html);
            self::assertStringNotContainsString('<script>', $html);
        }
    }

    public function testUploadedThemeCannotUseTheAreaFunctionToEscapeTheSandbox(): void
    {
        foreach ([
            '{{ theme_area("sidebar") }}{{ constant("PHP_VERSION") }}',
            '{{ theme_area("sidebar")|raw }}',
            '{{ theme_area("sidebar") }}{{ app.request.server }}',
        ] as $source) {
            $theme = $this->theme($source);
            $current = $this->current(new ThemeView($theme, ThemeDesign::defaults(), areas: ['sidebar' => [$this->block('1', 'Allowed content')]]));
            $renderer = $this->blockRenderer(static fn (array $settings): SidebarBlockPresentation => new SidebarBlockPresentation('widget', ['title' => $settings['title']]));
            $areas = $this->areaRendering($current, [$renderer]);
            self::assertSame('<p>Core fallback</p>', $this->rendering($current, $areas)->render('page', [], [], '<p>Core fallback</p>'));
        }
    }

    private function theme(string $source): Theme
    {
        file_put_contents($this->directory.'/templates/page.html.twig', $source);

        return new Theme('uploaded-theme', 'Uploaded', '1.0.0', '', '', false, substr(hash('sha256', $source), 0, 24), $this->directory, ['page' => 'templates/page.html.twig'], [], ThemeDesign::defaults(), [], [
            'sidebar' => ['label' => 'Sidebar', 'allowedBlocks' => ['test.widget'], 'maxBlocks' => 3, 'defaults' => []],
        ]);
    }

    private function current(ThemeView $view): CurrentTheme
    {
        $current = $this->createStub(CurrentTheme::class);
        $current->method('get')->willReturn($view);

        return $current;
    }

    private function block(string $id, string $title): array
    {
        return ['id' => str_repeat($id, 32), 'type' => 'test.widget', 'settings' => ['title' => $title]];
    }

    private function blockRenderer(\Closure $present): SidebarBlockRenderer
    {
        $renderer = $this->createStub(SidebarBlockRenderer::class);
        $renderer->method('name')->willReturn('test.widget');
        $renderer->method('present')->willReturnCallback($present);

        return $renderer;
    }

    private function areaRendering(CurrentTheme $current, array $renderers): ConfiguredThemeAreaRendering
    {
        $twig = new Environment(new ArrayLoader(['widget' => '<aside>{{ title }}</aside>']), ['autoescape' => 'html']);

        return new ConfiguredThemeAreaRendering($current, $this->types, $renderers, static fn (): Environment => $twig, new NullLogger());
    }

    private function rendering(CurrentTheme $current, ConfiguredThemeAreaRendering $areas): SandboxedThemeRendering
    {
        return new SandboxedThemeRendering($current, $this->factory, $this->assets, new NullLogger(), static fn (): ConfiguredThemeAreaRendering => $areas);
    }
}
