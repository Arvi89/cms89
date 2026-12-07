<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Application\ManageTaxonomy;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Contracts\EditorPage;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\Cms\Themes\Application\ThemeManager;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class PolishedThemesTest extends WebTestCase
{
    private KernelBrowser $browser;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        $em = self::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($em);
    }

    public static function themes(): iterable
    {
        $design = ['accent' => '#415abe', 'background' => '#f4f3ff', 'font' => 'sans', 'width' => 'comfortable', 'radius' => 'soft', 'showTopics' => false];
        yield 'After Hours' => ['after-hours', 'footerNote', ['accent' => '#415abe', 'showTopics' => false]];
        yield 'Evergreen' => ['evergreen', 'mainSidebar', [...$design, 'postLayout' => 'sidebar', 'pageLayout' => 'sidebar']];
        yield 'Mosaic' => ['mosaic', 'footerNote', $design];
    }

    /** Every included theme shows the same rich content, with its own look and controls. */
    #[DataProvider('themes')]
    public function testIncludedThemesPreserveRichContentAndPublishTheirOwnControls(string $theme, string $customArea, array $settings): void
    {
        $this->publishRichContent();
        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->saveSettings($theme, $settings, $manager->state()->version);
        $manager->saveAreas($theme, [$customArea => [[
            'id' => str_repeat('e', 32), 'type' => 'content.custom',
            'settings' => ['title' => '', 'document' => $this->paragraphDocument('Shared note without a heading.')],
        ]]], $manager->state()->version);
        $manager->activate($theme, $manager->state()->version);

        foreach (['/guide', '/blog/polished-story'] as $url) {
            $crawler = $this->browser->request('GET', $url);
            self::assertResponseIsSuccessful();
            self::assertSelectorExists('body[data-theme="'.$theme.'"]');
            $style = $crawler->filter('head style')->text();
            self::assertStringContainsString('--theme-accent:#415abe', $style);
            if (isset($settings['background'])) {
                self::assertStringContainsString('--theme-background:#f4f3ff', $style);
                self::assertStringContainsString('--theme-content-width:800px', $style);
                self::assertStringContainsString('--theme-radius:8px', $style);
            }
            self::assertSelectorTextContains('main h2', 'A useful heading');
            self::assertSelectorTextContains('main .content-callout[data-tone="warning"]', 'Keep a local copy.');
            self::assertSelectorTextContains('main table th', 'Feature');
            self::assertSelectorTextContains('main table td:nth-child(2)', 'Ready');
            self::assertSelectorExists('main ul[data-type="taskList"] input[type="checkbox"][checked][disabled]');
            self::assertSelectorTextContains('main pre code', '<script>literal code</script>');
            self::assertSelectorNotExists('main pre script');
            self::assertSelectorExists('main strong');
            self::assertSelectorExists('main a[href="/blog/search/results?q=ideas"]');
            self::assertSelectorExists('main .content-image[data-rotation="90"][data-flip-x="true"][data-image-align="right"]');
            self::assertSelectorTextContains('main .content-image figcaption', 'Caption for adjusted placement');
            self::assertSelectorTextContains('.site-menu-disclosure>summary', 'Learning resources, guides and practical field notes');
            self::assertSelectorExists('.site-submenu a[href="/guide"]');
            self::assertSelectorExists('header a[href="/search/results"]');
            self::assertSelectorTextContains('[data-theme-area="'.$customArea.'"]', 'Shared note without a heading.');
            self::assertSelectorNotExists('[data-theme-area="'.$customArea.'"] .sidebar-widget-title');
            if ('/blog/polished-story' === $url) {
                self::assertSelectorNotExists('main .post-topics');
                self::assertSelectorExists('.blog-featured-image img[alt="A tall featured image"]');
                self::assertSelectorTextContains('.blog-featured-image figcaption', 'Featured portrait caption');
            }
        }

        foreach ($settings as $key => $value) {
            self::assertSame($value, self::getContainer()->get(ThemeManager::class)->state()->activeSettings[$key]);
        }
    }

    public function testPaletteAndLayoutChangesPreviewPrivatelyUntilTheOwnerAppliesThem(): void
    {
        $this->publishGuide($this->paragraphDocument('Guide for the design preview.'));
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);

        foreach (['evergreen', 'mosaic'] as $theme) {
            $manager = self::getContainer()->get(ThemeManager::class);
            $manager->activate($theme, $manager->state()->version);
            $default = self::getContainer()->get(ThemeCatalog::class)->get($theme)->defaults['accent'];
            $this->browser->request('GET', '/admin/appearance/'.$theme.'/design');
            self::assertResponseIsSuccessful();
            foreach (['accent', 'background', 'font', 'width', 'radius', 'showTopics'] as $key) {
                self::assertSelectorExists('[name="theme_design['.$key.']"]');
            }
            $this->browser->submitForm('Save design', [
                'theme_design[accent]' => '#6b3fa1', 'theme_design[background]' => '#fbf6ff',
                'theme_design[font]' => 'sans', 'theme_design[width]' => 'comfortable', 'theme_design[radius]' => 'soft',
                'theme_design[showTopics]' => false,
            ]);
            self::assertResponseRedirects('/admin/appearance/'.$theme.'/design', 303);
            self::assertSame($default, self::getContainer()->get(ThemeManager::class)->state()->activeSettings['accent']);

            $crawler = $this->browser->request('GET', '/guide?theme_preview='.$theme);
            self::assertResponseIsSuccessful();
            self::assertSelectorExists('body[data-theme-preview="'.$theme.'"]');
            self::assertStringContainsString('--theme-accent:#6b3fa1', $crawler->filter('head style')->text());
            self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
            $crawler = $this->browser->request('GET', '/guide');
            self::assertSelectorNotExists('[data-theme-preview]');
            self::assertStringContainsString('--theme-accent:'.$default, $crawler->filter('head style')->text());

            $this->browser->request('GET', '/admin/appearance/'.$theme.'/design');
            $this->browser->submitForm('Apply saved design');
            self::assertResponseRedirects('/admin/appearance', 303);
            $crawler = $this->browser->request('GET', '/guide');
            self::assertResponseIsSuccessful();
            self::assertStringContainsString('--theme-accent:#6b3fa1', $crawler->filter('head style')->text());
        }
    }

    private function publishGuide(array $document): EditorPage
    {
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Guide', 'guide', $document);

        return $pages->publish($page->id, $page->version);
    }

    private function publishRichContent(): void
    {
        $assetPath = tempnam(sys_get_temp_dir(), 'cms89-polished-theme-');
        if (false === $assetPath) {
            throw new \RuntimeException('Cannot create an image fixture.');
        }
        try {
            file_put_contents($assetPath, base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAIAAAASFvFNAAAAEElEQVR4nGNwaDgAQQxwFgBXFAkBU3oiMwAAAABJRU5ErkJggg=='));
            $asset = self::getContainer()->get(MediaLibrary::class)->upload($assetPath, 'Theme landscape.png');
        } finally {
            unlink($assetPath);
        }
        $document = $this->richDocument('/media/images/'.$asset->id);
        $page = $this->publishGuide($document);
        $category = self::getContainer()->get(ManageTaxonomy::class)->save(null, 'category', 'Ideas', 'ideas');
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'A polished article', 'polished-story', $document,
            featuredImage: ['src' => '/media/images/'.$asset->id, 'alt' => 'A tall featured image', 'caption' => 'Featured portrait caption', 'naturalWidth' => 3, 'naturalHeight' => 2],
            taxonomyIds: [$category->id]);
        $posts->publish($post->id, $post->version);
        $site = self::getContainer()->get(SiteConfiguration::class);
        $site->save($site->get()->version, null, [[
            'id' => bin2hex(random_bytes(16)), 'type' => 'group', 'target' => null,
            'label' => 'Learning resources, guides and practical field notes',
            'children' => [['id' => bin2hex(random_bytes(16)), 'type' => 'page', 'target' => $page->id, 'label' => 'The guide', 'children' => []]],
        ]]);
    }

    private function paragraphDocument(string $text): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [$this->paragraph($text)]];
    }

    private function paragraph(string $text): array
    {
        return ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]];
    }

    private function richDocument(string $image): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'heading', 'attrs' => ['level' => 2], 'content' => [['type' => 'text', 'text' => 'A useful heading']]],
            ['type' => 'paragraph', 'content' => [
                ['type' => 'text', 'text' => 'Strong content', 'marks' => [['type' => 'bold']]],
                ['type' => 'text', 'text' => ' and a useful search link.', 'marks' => [['type' => 'link', 'attrs' => ['href' => '/blog/search/results?q=ideas']]]],
            ]],
            ['type' => 'callout', 'attrs' => ['tone' => 'warning'], 'content' => [$this->paragraph('Keep a local copy.')]],
            ['type' => 'taskList', 'content' => [
                ['type' => 'taskItem', 'attrs' => ['checked' => true], 'content' => [$this->paragraph('A completed task')]],
            ]],
            ['type' => 'codeBlock', 'content' => [['type' => 'text', 'text' => '<script>literal code</script>']]],
            ['type' => 'table', 'content' => [
                ['type' => 'tableRow', 'content' => [
                    ['type' => 'tableHeader', 'content' => [$this->paragraph('Feature')]],
                    ['type' => 'tableHeader', 'content' => [$this->paragraph('Status')]],
                ]],
                ['type' => 'tableRow', 'content' => [
                    ['type' => 'tableCell', 'content' => [$this->paragraph('Theme')]],
                    ['type' => 'tableCell', 'content' => [$this->paragraph('Ready')]],
                ]],
            ]],
            ['type' => 'image', 'attrs' => [
                'src' => $image, 'alt' => 'An adjusted landscape', 'caption' => 'Caption for adjusted placement',
                'naturalWidth' => 3, 'naturalHeight' => 2, 'width' => 55, 'rotation' => 90, 'flipX' => true, 'imageAlign' => 'right',
            ]],
        ]];
    }
}
