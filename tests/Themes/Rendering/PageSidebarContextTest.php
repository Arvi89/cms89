<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use App\Themes\Application\RegisteredSidebarBlockTypes;
use App\Themes\Application\ThemeAreaConfiguration;
use App\Themes\Application\ThemeManager;
use App\Themes\Application\ThemeSidebarConfiguration;
use App\Themes\Contracts\CurrentTheme;
use App\Themes\Contracts\SidebarBlockPresentation;
use App\Themes\Contracts\SidebarBlockRenderer;
use App\Themes\Contracts\SidebarBlockType;
use App\Themes\Contracts\Theme;
use App\Themes\Contracts\ThemeCatalog;
use App\Themes\Contracts\ThemeDesign;
use App\Themes\Contracts\ThemeView;
use App\Themes\Infrastructure\Rendering\AvailablePageSidebarChoices;
use App\Themes\Infrastructure\Rendering\ConfiguredThemeAreaRendering;
use App\Themes\Infrastructure\Rendering\RequestPageSidebarContext;
use Psr\Log\NullLogger;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Twig\Environment;
use Twig\Loader\ArrayLoader;

final class PageSidebarContextTest extends KernelTestCase
{
    public function testPageChoicesAffectOnlyTheirAllowedAreaAndDoNotLeakBetweenRequests(): void
    {
        $types = new RegisteredSidebarBlockTypes([new class implements SidebarBlockType {
            public function name(): string
            {
                return 'test.widget';
            }

            public function label(): string
            {
                return 'Widget';
            }

            public function fields(): array
            {
                return [];
            }

            public function defaults(): array
            {
                return ['title' => ''];
            }

            public function normalize(array $settings): array
            {
                return ['title' => (string) ($settings['title'] ?? '')];
            }

            public function imageIds(array $settings): array
            {
                return [];
            }
        }]);
        $theme = new Theme('example', 'Example', '1.0.0', '', '', true, 'test', '', [], [], ThemeDesign::defaults(), [], [
            'sidebar' => ['label' => 'Sidebar', 'allowedBlocks' => ['test.widget'], 'maxBlocks' => 3, 'defaults' => []],
            'footer' => ['label' => 'Footer', 'allowedBlocks' => ['test.widget'], 'maxBlocks' => 3, 'defaults' => []],
        ], ['area' => 'sidebar', 'allowNone' => true, 'allowVariations' => true]);
        $placement = static fn (string $text): array => [['id' => str_repeat('1', 32), 'type' => 'test.widget', 'settings' => ['title' => $text]]];
        $id = str_repeat('a', 32);
        $view = new ThemeView($theme, ThemeDesign::defaults(), areas: ['sidebar' => $placement('Default blocks'), 'footer' => $placement('Shared footer')], variations: [
            $id => ['id' => $id, 'name' => 'Support', 'area' => 'sidebar', 'blocks' => $placement('Support <links>')],
        ]);
        $current = $this->createStub(CurrentTheme::class);
        $current->method('get')->willReturn($view);
        $choices = new AvailablePageSidebarChoices($this->createStub(ThemeManager::class), $this->createStub(ThemeCatalog::class), new ThemeSidebarConfiguration(new ThemeAreaConfiguration($types)));
        $requests = new RequestStack();
        $context = new RequestPageSidebarContext($current, $choices, $requests);
        $twig = new Environment(new ArrayLoader(['widget.html.twig' => '<section>{{ title }}</section>']), ['autoescape' => 'html']);
        $renderer = new class implements SidebarBlockRenderer {
            public function name(): string
            {
                return 'test.widget';
            }

            public function present(array $settings, array $context): SidebarBlockPresentation
            {
                return new SidebarBlockPresentation('widget.html.twig', $settings);
            }
        };
        $rendering = new ConfiguredThemeAreaRendering($current, $types, [$renderer], static fn (): Environment => $twig, new NullLogger(), $context);
        $first = Request::create('/support');
        $requests->push($first);
        $context->select(['mode' => 'variation', 'theme' => 'example', 'area' => 'sidebar', 'variationId' => $id]);
        self::assertStringContainsString('Support &lt;links&gt;', $rendering->render('sidebar'));
        self::assertStringContainsString('Shared footer', $rendering->render('footer'));
        self::assertStringNotContainsString('Default blocks', $rendering->render('sidebar'));
        $requests->pop();

        $requests->push(Request::create('/without-sidebar'));
        self::assertSame('default', $context->get()['mode']);
        $context->select(['mode' => 'none', 'theme' => 'example', 'area' => 'sidebar']);
        self::assertSame('', $rendering->render('sidebar'));
        self::assertStringContainsString('Shared footer', $rendering->render('footer'));
        $requests->pop();

        $requests->push(Request::create('/ordinary-page'));
        self::assertStringContainsString('Default blocks', $rendering->render('sidebar'));
        $context->select(['mode' => 'variation', 'theme' => 'other', 'area' => 'sidebar', 'variationId' => $id]);
        self::assertStringContainsString('Default blocks', $rendering->render('sidebar'));
        $requests->pop();

        $requests->push($first);
        self::assertSame('variation', $context->get()['mode']);
        self::assertStringContainsString('Support &lt;links&gt;', $rendering->render('sidebar'));
    }
}
