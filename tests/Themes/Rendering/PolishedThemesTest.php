<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use App\Blog\Application\Comments\ModerateComment;
use App\Blog\Application\Comments\SubmitComment;
use App\Blog\Application\ManageTaxonomy;
use App\Blog\Contracts\PostEditor;
use App\Content\Contracts\PageEditor;
use App\Content\Domain\Document;
use App\Content\Domain\Page;
use App\Content\Domain\PageRepository;
use App\Identity\Application\CreateAdministrator;
use App\Media\Contracts\MediaLibrary;
use App\Site\Contracts\SiteConfiguration;
use App\Tests\Support\TestDatabase;
use App\Themes\Contracts\ThemeCatalog;
use App\Themes\Contracts\ThemeManager;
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
        yield 'Atlas' => ['atlas', 'footerNote'];
        yield 'Mosaic' => ['mosaic', 'footerNote'];
        yield 'Folio' => ['folio', 'afterContent'];
    }

    #[DataProvider('themes')]
    public function testPolishedThemesPreserveRichContentAndPublishTheirOwnCompleteControls(string $theme, string $customArea): void
    {
        $this->content();
        $manager = self::getContainer()->get(ThemeManager::class);
        $settings = ['accent' => '#415abe', 'background' => '#f4f3ff', 'font' => 'sans', 'width' => 'comfortable', 'radius' => 'soft', 'showTopics' => false];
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
            self::assertSelectorCount(1, 'main#main');
            self::assertSelectorNotExists('.theme-preview-error');
            self::assertStringContainsString('--theme-accent:#415abe', $crawler->filter('head style')->text());
            self::assertStringContainsString('--theme-background:#f4f3ff', $crawler->filter('head style')->text());
            self::assertStringContainsString('--theme-content-width:800px', $crawler->filter('head style')->text());
            self::assertStringContainsString('--theme-radius:8px', $crawler->filter('head style')->text());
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
            self::assertSelectorExists('form[role="search"][action="/search/results"] input[name="q"]');
            self::assertSelectorTextContains('[data-theme-area="'.$customArea.'"]', 'Shared note without a heading.');
            self::assertSelectorNotExists('[data-theme-area="'.$customArea.'"] .sidebar-widget-title');
        }

        $this->browser->request('GET', '/guide');
        self::assertSelectorNotExists('main h1, main .article-header time');
        self::assertSelectorExists('meta[name="description"][content="Public guide description."]');
        $this->browser->request('GET', '/blog/polished-story');
        self::assertSelectorNotExists('main h1, main .article-header time, main .folio-post-heading time');
        self::assertSelectorNotExists('main .post-topics');
        self::assertSelectorExists('.blog-featured-image img[alt="A tall featured image"]');
        self::assertSelectorTextContains('.blog-featured-image figcaption', 'Featured portrait caption');
        self::assertSelectorTextContains('.post-comments', 'A useful response.');
        self::assertSelectorExists('meta[property="og:type"][content="article"]');
        self::assertSelectorExists('meta[name="description"][content="Public article description."]');
        self::assertSelectorTextNotContains('main', 'PRIVATE');

        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.blog-feed[data-layout="grid"][data-columns="2"]');
        self::assertSelectorTextContains('.blog-card', 'A polished article');
        self::assertSelectorExists('.blog-card a[href="/blog/polished-story"]');

        foreach ($settings as $key => $value) {
            self::assertSame($value, self::getContainer()->get(ThemeManager::class)->state()->activeSettings[$key]);
        }
    }

    public function testPaletteAndLayoutChangesPreviewPrivatelyUntilTheOwnerAppliesThem(): void
    {
        $this->content();
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);

        foreach (['atlas', 'mosaic', 'folio'] as $theme) {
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

    private function content(): void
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
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Hidden guide title', 'guide', $document, showTitle: false, showDate: false, seo: ['description' => 'Public guide description.']);
        $pages->publish($page->id, $page->version);
        $landing = new Page('The journal', 'blog', '', document: Document::fromArray([
            'version' => 1, 'type' => 'doc', 'content' => [['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => ['layout' => 'grid', 'columns' => 2]]]],
        ]), routeKey: 'blog.index');
        $landing->publish();
        self::getContainer()->get(PageRepository::class)->save($landing);
        $category = self::getContainer()->get(ManageTaxonomy::class)->save(null, 'category', 'Ideas', 'ideas');
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'A polished article', 'polished-story', $document, showTitle: false, showDate: false,
            excerpt: 'A public summary.',
            featuredImage: ['src' => '/media/images/'.$asset->id, 'alt' => 'A tall featured image', 'caption' => 'Featured portrait caption', 'naturalWidth' => 3, 'naturalHeight' => 2],
            taxonomyIds: [$category->id], seo: ['description' => 'Public article description.']);
        $post = $posts->publish($post->id, $post->version);
        $posts->save($post->id, $post->version, 'PRIVATE new title', 'polished-story', $this->paragraphDocument('PRIVATE new content.'));
        $comment = (self::getContainer()->get(SubmitComment::class))($post->id, str_repeat('1', 32), 'A reader', 'A useful response.');
        (self::getContainer()->get(ModerateComment::class))($comment->id, $comment->version, 'approve');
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
