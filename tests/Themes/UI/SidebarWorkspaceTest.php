<?php

declare(strict_types=1);

namespace App\Tests\Themes\UI;

use Cms89\Cms\Themes\Application\RegisteredSidebarBlockTypes;
use Cms89\Cms\Themes\Application\ThemeAreaConfiguration;
use Cms89\Cms\Themes\Application\ThemeHomepageKind;
use Cms89\Cms\Themes\Application\ThemePreviewTargets;
use Cms89\Cms\Themes\Application\ThemeSidebarAssignments;
use Cms89\Cms\Themes\Application\ThemeSidebarConfiguration;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeDesign;
use Cms89\Cms\Themes\Contracts\ThemePreviewTarget;
use Cms89\Cms\Themes\Contracts\ThemeState;
use Cms89\Cms\Themes\UI\SidebarWorkspace;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Form\Extension\Validator\ValidatorExtension;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\Forms;
use Symfony\Component\Form\FormView;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Validator\Validation;

final class SidebarWorkspaceTest extends KernelTestCase
{
    #[DataProvider('homepageContexts')]
    public function testHomepagePreviewFollowsItsActualContentKindWithoutLosingItsIdentity(array $contexts, ?string $homeKind, bool $expected, string $returnTo): void
    {
        $theme = $this->theme($contexts);
        $workspace = $this->workspace($homeKind, [new ThemePreviewTarget('home', 'Home', '/?language=en#intro')]);
        $view = $workspace->view($theme, $this->state(), returnTo: $returnTo, region: 'mainSidebar');

        self::assertSame($expected, isset($view['sidebar_previews']['home']));
        if ($expected) {
            $home = $view['sidebar_previews']['home'];
            self::assertSame('Homepage', $home['label']);
            self::assertSame('Home', $home['title']);
            self::assertSame('/?language=en&theme_preview=test#intro', $home['assignmentUrl']);
            self::assertSame(
                'areas' === $returnTo ? '/?language=en&theme_preview=test&sidebar_preview=area&sidebar_area=mainSidebar#intro' : $home['assignmentUrl'],
                $home['url'],
            );
        }
    }

    public static function homepageContexts(): iterable
    {
        foreach (['areas', 'sidebars'] as $returnTo) {
            yield $returnTo.' page homepage inherits page region' => [['page'], 'page', true, $returnTo];
            yield $returnTo.' blog homepage inherits archive region' => [['archive'], 'archive', true, $returnTo];
            yield $returnTo.' page region excludes blog homepage' => [['page'], 'archive', false, $returnTo];
            yield $returnTo.' archive region excludes page homepage' => [['archive'], 'page', false, $returnTo];
            yield $returnTo.' unavailable homepage has no inferred kind' => [['page'], null, false, $returnTo];
            yield $returnTo.' explicit homepage support needs no inherited kind' => [['home'], null, true, $returnTo];
        }
    }

    public function testFocusedRegionPreviewIgnoresContextsSupportedOnlyByAnotherRegion(): void
    {
        $theme = $this->theme(['post'], ['page']);
        $workspace = $this->workspace('page', [
            new ThemePreviewTarget('home', 'Home', '/'),
            new ThemePreviewTarget('page-about', 'About', '/about'),
            new ThemePreviewTarget('post-story', 'Story', '/blog/story'),
        ]);
        $focused = $workspace->view($theme, $this->state(), returnTo: 'areas', region: 'mainSidebar');
        self::assertSame(['post'], array_keys($focused['sidebar_previews']));
        $all = $workspace->view($theme, $this->state());
        self::assertSame(['home', 'page', 'post'], array_keys($all['sidebar_previews']));
    }

    public function testHomeOnlyRegionDescribesItsDefaultAsThemeLayout(): void
    {
        $forms = Forms::createFormFactoryBuilder()->addExtension(new ValidatorExtension(Validation::createValidator()))->getFormFactory();
        $form = $this->workspace(null, [], $forms)->assignmentsForm($this->theme(['home']), $this->state());
        self::assertSame('Theme layout', $form->get('home')->createView()->vars['choices'][0]->label);

        $inherited = $this->workspace('page', [], $forms)->assignmentsForm($this->theme(['page', 'home']), $this->state());
        self::assertSame('Follow page or archive rule', $inherited->get('home')->createView()->vars['choices'][0]->label);
    }

    private function workspace(?string $homeKind, array $targets, ?FormFactoryInterface $forms = null): SidebarWorkspace
    {
        if (null === $forms) {
            $form = $this->createStub(FormInterface::class);
            $form->method('createView')->willReturn(new FormView());
            $forms = $this->createStub(FormFactoryInterface::class);
            $forms->method('createNamed')->willReturn($form);
        }
        $urls = $this->createStub(UrlGeneratorInterface::class);
        $urls->method('generate')->willReturn('/assignments');
        $previews = $this->createStub(ThemePreviewTargets::class);
        $previews->method('all')->willReturn($targets);
        $homepage = $this->createStub(ThemeHomepageKind::class);
        $homepage->method('kind')->willReturn($homeKind);
        $areas = new ThemeAreaConfiguration(new RegisteredSidebarBlockTypes([]));

        return new SidebarWorkspace(new ThemeSidebarAssignments(), new ThemeSidebarConfiguration($areas), $areas, $forms, $urls, $previews, $homepage);
    }

    private function theme(array $contexts, ?array $otherContexts = null): Theme
    {
        $area = ['label' => 'Main sidebar', 'allowedBlocks' => ['test.widget'], 'maxBlocks' => 3, 'defaults' => []];
        $areas = ['mainSidebar' => $area];
        $sidebars = ['mainSidebar' => ['allowNone' => true, 'allowVariations' => true, 'contexts' => $contexts]];
        if (null !== $otherContexts) {
            $areas['otherSidebar'] = [...$area, 'label' => 'Other sidebar'];
            $sidebars['otherSidebar'] = ['allowNone' => true, 'allowVariations' => true, 'contexts' => $otherContexts];
        }

        return new Theme('test', 'Test', '1.0.0', '', '', true, 'test', '', [], [], ThemeDesign::defaults(), areas: $areas, sidebars: $sidebars);
    }

    private function state(): ThemeState
    {
        return new ThemeState('test', 1, [], ThemeDesign::defaults());
    }
}
