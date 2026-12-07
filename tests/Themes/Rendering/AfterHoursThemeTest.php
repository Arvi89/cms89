<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Application\ManageTaxonomy;
use Cms89\Cms\Blog\Application\PostQueries;
use Cms89\Cms\Blog\Contracts\EditorPost;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Contracts\EditorPage;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Domain\Document;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageRepository;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\Cms\Themes\Application\ThemeManager;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class AfterHoursThemeTest extends WebTestCase
{
    private KernelBrowser $browser;
    private EditorPage $homepage;
    private EditorPost $post;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $taxonomy = self::getContainer()->get(ManageTaxonomy::class);
        $category = $taxonomy->save(null, 'category', 'Development', 'development');
        $tag = $taxonomy->save(null, 'tag', 'Symfony', 'symfony');
        $image = $this->image();
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(
            bin2hex(random_bytes(16)), 0, 'Building a useful CMS', 'building-a-useful-cms',
            $this->document(str_repeat('Useful software ', 200)), excerpt: 'A published introduction.',
            featuredImage: $image, taxonomyIds: [$category->id, $tag->id],
        );
        $this->post = $posts->publish($post->id, $post->version);
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'After hours home', 'after-hours-home', $this->cover($image), showTitle: false, showDate: false);
        $this->homepage = $pages->publish($page->id, $page->version);
        $site = self::getContainer()->get(SiteConfiguration::class);
        $site->save($site->get()->version, $this->homepage->id, [[
            'id' => str_repeat('a', 32), 'type' => 'url', 'target' => '/blog', 'label' => 'Writing', 'children' => [],
        ]]);
        $this->activate();
    }

    public function testPublishedHomepageKeepsItsEditableCoverAndUsesPublishedMetadataInTheWritingIndex(): void
    {
        $posts = self::getContainer()->get(PostEditor::class);
        $privateCategory = self::getContainer()->get(ManageTaxonomy::class)->save(null, 'category', 'PRIVATE topic', 'private-topic');
        $posts->save($this->post->id, $this->post->version, 'PRIVATE working title', 'private-working-address', $this->document('Short private draft.'), taxonomyIds: [$privateCategory->id]);
        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('body[data-theme="after-hours"] .after-shell');
        self::assertSelectorExists('.after-shell[data-cover-style="photo"]');
        self::assertSelectorCount(1, 'main#main .after-home');
        self::assertSelectorCount(1, '.after-home h1');
        self::assertSelectorTextContains('.after-home h1', 'BEHIND');
        self::assertSelectorCount(2, '.after-home h1 br');
        self::assertSelectorExists('.after-home .composer-section[data-tone="accent"] .composer-columns[data-layout="two"]');
        self::assertSelectorExists('.after-home .composer-column img[alt="An electronic workbench"]');
        self::assertSelectorExists('.after-home a[href="/blog/building-a-useful-cms"].composer-link-card');
        self::assertSelectorTextContains('.after-entry h2', 'Building a useful CMS');
        self::assertSelectorTextContains('.after-entry-meta a[href="/blog/category/development"]', 'Development');
        self::assertSelectorTextContains('.after-entry-time', '2 min read');
        self::assertSelectorNotExists('.after-entry-image, .after-entry .blog-excerpt, .theme-post-sidebar, .theme-content-sidebar, .theme-preview-error');
        self::assertSelectorTextNotContains('main', 'PRIVATE');
        // Registration is closed, so the header offers no account links: the footer is the owner's way in.
        self::assertSelectorNotExists('.after-header .after-account');
        self::assertSelectorTextContains('.after-footer-line .after-footer-account a[href="/login"]', 'Sign in');
        self::assertSame($this->homepage->document, self::getContainer()->get(PageEditor::class)->get($this->homepage->id)->document);
        self::assertNull(self::getContainer()->get(ThemeCatalog::class)->get('after-hours')->pageSidebar);
    }

    public function testEachFeedRespectsItsOwnLayoutImagesExcerptsAndDates(): void
    {
        $pages = self::getContainer()->get(PageEditor::class);
        $feed = static fn (array $settings): array => [
            'type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => ['showPagination' => false, ...$settings]],
        ];
        $document = ['version' => 1, 'type' => 'doc', 'content' => [
            $feed(['layout' => 'grid', 'columns' => 3, 'showImage' => true, 'showExcerpt' => true, 'showDate' => true]),
            $feed(['layout' => 'list', 'showImage' => false, 'showExcerpt' => false, 'showDate' => false]),
            $feed(['layout' => 'list', 'showImage' => true, 'showExcerpt' => true, 'showDate' => true]),
        ]];
        $saved = $pages->save($this->homepage->id, $this->homepage->version, $this->homepage->title, $this->homepage->slug, $document, showTitle: false, showDate: false);
        $pages->publish($saved->id, $saved->version);

        $crawler = $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        $feeds = $crawler->filter('.blog-feed');
        self::assertCount(3, $feeds);
        self::assertSame('grid', $feeds->eq(0)->attr('data-layout'));
        self::assertSame('3', $feeds->eq(0)->attr('data-columns'));
        foreach ([0, 2] as $index) {
            self::assertCount(1, $feeds->eq($index)->filter('.after-entry-image img[srcset]'));
            self::assertSame('A published introduction.', $feeds->eq($index)->filter('.blog-excerpt')->text());
            self::assertCount(1, $feeds->eq($index)->filter('.after-entry-meta time'));
        }
        self::assertSame('list', $feeds->eq(1)->attr('data-layout'));
        self::assertCount(0, $feeds->eq(1)->filter('.after-entry-image, .blog-excerpt, time'));
        self::assertSame('Building a useful CMS', $feeds->eq(1)->filter('h2')->text());
        self::assertSelectorNotExists('.theme-preview-error');
    }

    public function testSecondaryPageKeepsABalancedIntroductionWhenHomepageUsesThePoster(): void
    {
        $manager = self::getContainer()->get(ThemeManager::class);
        $state = $manager->saveSettings('after-hours', ['coverStyle' => 'poster'], $manager->state()->version);
        $manager->activate('after-hours', $state->version);
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'About the author', 'about-the-author', $this->homepage->document, showTitle: false, showDate: false);
        $pages->publish($page->id, $page->version);

        $this->browser->request('GET', '/about-the-author');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.after-page[data-introduction="photo"]:not(.after-home)');
        self::assertSelectorCount(1, 'main h1');
        self::assertSelectorExists('.after-page .composer-section[data-tone="accent"] img');
        self::assertSelectorNotExists('.theme-preview-error');

        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.after-home[data-introduction="poster"]');
        self::assertSame($page->document, self::getContainer()->get(PageEditor::class)->get($page->id)->document);
    }

    public function testProfilePageKeepsASizedPortraitButtonRowsLabelsAndOneWayBack(): void
    {
        $gray = static fn (string $text): array => ['type' => 'text', 'text' => $text, 'marks' => [['type' => 'textColor', 'attrs' => ['tone' => 'gray']]]];
        $button = static fn (string $label, string $href, string $variant): array => ['type' => 'button', 'attrs' => ['label' => $label, 'href' => $href, 'variant' => $variant, 'align' => 'left']];
        $document = ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'section', 'attrs' => ['tone' => 'accent', 'width' => 'wide', 'spacing' => 'compact'], 'content' => [
                ['type' => 'columns', 'attrs' => ['layout' => 'two'], 'content' => [
                    ['type' => 'column', 'content' => [
                        ['type' => 'paragraph', 'content' => [$gray('CV · Backend engineer')]],
                        ['type' => 'heading', 'attrs' => ['level' => 1], 'content' => [['type' => 'text', 'text' => 'Ada Example']]],
                        $button('Get in touch', '/blog', 'primary'),
                        $button('LinkedIn', 'https://www.linkedin.com/in/example/', 'secondary'),
                    ]],
                    ['type' => 'column', 'content' => [['type' => 'image', 'attrs' => [...$this->image(), 'width' => 46]]]],
                ]],
            ]],
            ['type' => 'section', 'attrs' => ['tone' => 'default', 'width' => 'wide', 'spacing' => 'compact'], 'content' => [
                ['type' => 'columns', 'attrs' => ['layout' => 'right-wide'], 'content' => [
                    ['type' => 'column', 'content' => [
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Languages', 'marks' => [['type' => 'bold']]], ['type' => 'hardBreak'], $gray('Go · PHP')]],
                    ]],
                    ['type' => 'column', 'content' => [
                        ['type' => 'heading', 'attrs' => ['level' => 3], 'content' => [['type' => 'text', 'text' => 'Example Ltd', 'marks' => [['type' => 'link', 'attrs' => ['href' => 'https://example.com/']]]]]],
                    ]],
                ]],
            ]],
        ]];
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Ada Example · CV', 'cv', $document, showTitle: false, showDate: false);
        $pages->publish($page->id, $page->version);

        $crawler = $this->browser->request('GET', '/cv');
        self::assertResponseIsSuccessful();
        // The theme hides the back link when breadcrumbs already lead home, so both must stay where it expects them.
        self::assertSelectorExists('.after-main > .public-breadcrumbs');
        self::assertSelectorExists('.after-main .after-page > .back-link');
        // An image the author sized keeps that width instead of the cropped 4:3 introduction frame.
        self::assertSelectorExists('.after-page[data-introduction="photo"] .composer-section[data-tone="accent"] .content-image[data-width="46"] img');
        self::assertSelectorExists('.composer-column > .composer-button[data-align="left"] + .composer-button[data-align="left"]');
        // Only a first paragraph holding nothing but gray text is a label; a skill line with a bold name is not.
        self::assertSelectorCount(1, '.composer-column > p:first-child > [data-text-color="gray"]:only-child');
        self::assertSelectorExists('.composer-column > p:first-child > strong + br + [data-text-color="gray"]');
        self::assertSelectorExists('.composer-column > h3 > a[href="https://example.com/"]');

        $styles = $crawler->filter('link[rel="stylesheet"][href*="/after-hours/"]')->each(static fn ($link): string => (string) $link->attr('href'));
        self::assertCount(3, $styles);
        $css = '';
        foreach ($styles as $href) {
            $this->browser->request('GET', $href);
            self::assertResponseIsSuccessful();
            $css .= $this->browser->getInternalResponse()->getContent();
        }
        self::assertStringContainsString('.after-main:has(>.public-breadcrumbs) .back-link { display:none; }', $css);
        self::assertStringContainsString('.content-image:not([data-width]) .image-frame { width:100%; aspect-ratio:4/3;', $css);
        self::assertStringContainsString('.composer-button[data-align=left]+.composer-button[data-align=left] { display:inline-block;', $css);
        self::assertStringContainsString('>p:first-child:has(>[data-text-color=gray]:only-child) {', $css);
        self::assertStringContainsString(':is(h1,h2,h3,h4)>a[href^="http"]::after', $css);
    }

    public function testPostDisplayChoicesAndTopicsDoNotRemoveTheCoreDiscussionForm(): void
    {
        $this->login();
        $this->browser->request('GET', '/blog/building-a-useful-cms');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.after-post h1', 'Building a useful CMS');
        self::assertSelectorExists('.after-post-heading time[datetime]');
        $published = self::getContainer()->get(PostQueries::class)->publishedBySlug('building-a-useful-cms');
        self::assertSelectorTextContains('.after-post-meta time', $published->publishedAt->format('F j, Y'));
        self::assertSelectorTextContains('.after-post-category[href="/blog/category/development"]', 'Development');
        self::assertSelectorTextContains('.after-post-topics', 'Development');
        self::assertSelectorTextContains('.after-post-topics', 'Symfony');
        self::assertSelectorCount(1, '#comments form.comment-form');
        self::assertSelectorCount(1, '#comments textarea');
        self::assertSelectorNotExists('.theme-post-sidebar, .theme-preview-error');
        self::assertSelectorTextContains('.after-footer-account a[href="/admin"]', 'Workspace');
        self::assertSelectorNotExists('.after-footer-account a[href="/login"]');

        $posts = self::getContainer()->get(PostEditor::class);
        $hidden = $posts->save(bin2hex(random_bytes(16)), 0, 'An internal title', 'quiet-story', $this->document('Let the article lead.'), showTitle: false, showDate: false);
        $posts->publish($hidden->id, $hidden->version);
        $this->browser->request('GET', '/blog/quiet-story');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('.after-post-heading, .after-post h1');
        self::assertSelectorTextContains('.after-reading', 'Let the article lead.');
        self::assertSelectorCount(1, '#comments form.comment-form');

        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->saveSettings('after-hours', ['showTopics' => false], $manager->state()->version);
        $this->activate();
        $this->browser->request('GET', '/blog/building-a-useful-cms');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('.after-post-topics, .after-post-category');
        self::assertSelectorCount(1, '#comments form.comment-form');
    }

    public function testJournalIntroductionAndPaginationRemainEditablePageContent(): void
    {
        $posts = self::getContainer()->get(PostEditor::class);
        $second = $posts->save(bin2hex(random_bytes(16)), 0, 'Another story', 'another-story', $this->document('Another published story.'));
        $posts->publish($second->id, $second->version);
        $document = ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'section', 'attrs' => ['tone' => 'default', 'width' => 'wide', 'spacing' => 'compact'], 'content' => [
                ['type' => 'columns', 'attrs' => ['layout' => 'two'], 'content' => [
                    ['type' => 'column', 'content' => [
                        $this->paragraph('BLOG / ARVI89'),
                        ['type' => 'heading', 'attrs' => ['level' => 1], 'content' => [['type' => 'text', 'text' => 'The journal.']]],
                    ]],
                    ['type' => 'column', 'content' => [$this->paragraph('Notes from what I am building and learning.')]],
                ]],
            ]],
            ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => [
                'layout' => 'grid', 'columns' => 3, 'pageSize' => 1, 'showPagination' => true,
            ]]],
        ]];
        $landing = new Page('Journal', 'blog', 'Journal introduction.', routeKey: 'blog.index');
        $landing->reviseDocument('Journal', 'blog', Document::fromArray($document));
        $landing->setDisplay(false, false);
        $landing->publish();
        self::getContainer()->get(PageRepository::class)->save($landing);
        $storedDocument = self::getContainer()->get(PageEditor::class)->get($landing->getId())->document;

        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, 'main h1');
        self::assertSelectorTextContains('.after-archive h1', 'The journal.');
        self::assertSelectorTextContains('.after-archive', 'Notes from what I am building and learning.');
        self::assertSelectorCount(1, '.after-entry');
        self::assertSelectorExists('.blog-pagination a[rel="next"][href="/blog?page=2"]');
        self::assertSelectorNotExists('.theme-preview-error');

        $this->browser->request('GET', '/blog?page=2');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.after-entry');
        self::assertSelectorTextContains('.after-archive h1', 'The journal.');
        self::assertSelectorTextContains('.blog-pagination', 'Page 2 of 2');
        self::assertSelectorExists('.blog-pagination a[rel="prev"]');
        self::assertSelectorNotExists('.blog-pagination a[rel="next"], .theme-preview-error');
        self::assertSame($storedDocument, self::getContainer()->get(PageEditor::class)->get($landing->getId())->document);
    }

    public function testEditorPreviewUsesTheHomepageCoverWithoutSavingOrPublishingItsDraft(): void
    {
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/editor/pages/'.$this->homepage->id);
        $config = json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
        $draft = $this->homepage->document;
        $draft['content'][0]['content'][0]['content'][0]['content'][2] = $this->paragraph('PRIVATE editor-only introduction.');
        $this->browser->jsonRequest('POST', '/admin/editor/preview', [
            'pageId' => $this->homepage->id, 'title' => $this->homepage->title,
            'document' => $draft, 'showTitle' => false, 'showDate' => false,
        ], ['HTTP_X_CSRF_TOKEN' => $config['csrf']]);
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.after-home');
        self::assertSelectorTextContains('.after-home', 'PRIVATE editor-only introduction.');
        self::assertSelectorExists('.after-home .composer-section[data-tone="accent"] .composer-columns[data-layout="two"]');
        self::assertSelectorNotExists('.theme-preview-error');
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));

        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextNotContains('main', 'PRIVATE');
        self::assertSame($this->homepage->document, self::getContainer()->get(PageEditor::class)->get($this->homepage->id)->document);
        self::assertSame($this->homepage->version, self::getContainer()->get(PageEditor::class)->get($this->homepage->id)->version);
    }

    public function testSavedDesignPreviewStaysPrivateUntilApplyingWithoutRewritingTheHomepage(): void
    {
        $this->activate('evergreen');
        $this->login();
        $this->browser->request('GET', '/admin/appearance/after-hours/design');
        self::assertResponseIsSuccessful();
        $this->browser->submitForm('Save design', ['theme_design[wordmark]' => 'Arvi <builder>', 'theme_design[coverStyle]' => 'poster']);
        self::assertResponseRedirects('/admin/appearance/after-hours/design', 303);
        $this->browser->request('GET', '/?theme_preview=after-hours');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('body[data-theme-preview="after-hours"] .after-header');
        self::assertSelectorTextContains('.after-wordmark', 'Arvi <builder>');
        self::assertSelectorNotExists('.after-wordmark builder, .theme-preview-error');
        self::assertSelectorExists('.after-shell[data-cover-style="poster"]');
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        $this->browser->request('GET', '/');
        self::assertSelectorExists('body[data-theme="evergreen"]');
        self::assertSelectorNotExists('.after-shell');

        $this->browser->request('GET', '/admin/appearance/after-hours/design');
        $this->browser->submitForm('Activate theme');
        self::assertResponseRedirects('/admin/appearance', 303);
        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('body[data-theme="after-hours"] .after-shell');
        self::assertSelectorNotExists('.theme-preview-banner, .theme-preview-error');
        self::assertSelectorExists('.after-shell[data-cover-style="poster"]');
        $page = self::getContainer()->get(PageEditor::class)->get($this->homepage->id);
        self::assertSame($this->homepage->version, $page->version);
        self::assertSame($this->homepage->document, $page->document);
    }

    private function activate(string $theme = 'after-hours'): void
    {
        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->activate($theme, $manager->state()->version);
    }

    private function login(): void
    {
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
    }

    private function image(): array
    {
        $path = tempnam(sys_get_temp_dir(), 'after-hours-cover-');
        if (false === $path) {
            throw new \RuntimeException('Could not create a cover fixture.');
        }
        try {
            $image = imagecreatetruecolor(80, 60);
            imagepng($image, $path);
            imagedestroy($image);
            $asset = self::getContainer()->get(MediaLibrary::class)->upload($path, 'workbench.png');
        } finally {
            unlink($path);
        }

        return ['src' => '/media/images/'.$asset->id, 'alt' => 'An electronic workbench', 'naturalWidth' => 80, 'naturalHeight' => 60];
    }

    private function document(string $text): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [$this->paragraph($text)]];
    }

    private function paragraph(string $text): array
    {
        return ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]];
    }

    private function cover(array $image): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'section', 'attrs' => ['tone' => 'accent', 'width' => 'wide', 'spacing' => 'compact'], 'content' => [
                ['type' => 'columns', 'attrs' => ['layout' => 'two'], 'content' => [
                    ['type' => 'column', 'content' => [
                        $this->paragraph('NOTES ON MAKING SOFTWARE'),
                        ['type' => 'heading', 'attrs' => ['level' => 1], 'content' => [
                            ['type' => 'text', 'text' => 'BEHIND'], ['type' => 'hardBreak'],
                            ['type' => 'text', 'text' => 'THE'], ['type' => 'hardBreak'],
                            ['type' => 'text', 'text' => 'BUILD.'],
                        ]],
                        $this->paragraph('I build for the web and write about the decisions behind it.'),
                        ['type' => 'button', 'attrs' => ['label' => 'Explore the journal', 'href' => '/blog']],
                    ]],
                    ['type' => 'column', 'content' => [
                        ['type' => 'image', 'attrs' => $image],
                        $this->paragraph('FEATURED / 01'),
                        ['type' => 'linkCard', 'attrs' => ['title' => 'Building a useful CMS', 'href' => '/blog/building-a-useful-cms']],
                    ]],
                ]],
            ]],
            ['type' => 'heading', 'attrs' => ['level' => 2], 'content' => [['type' => 'text', 'text' => 'Latest entries']]],
            ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => ['layout' => 'list', 'showImage' => false, 'showExcerpt' => false, 'showPagination' => false]]],
        ]];
    }
}
