<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Application\ManageTaxonomy;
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
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class LeadStoryLayoutTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $landingId;
    private string $imageUrl;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $landing = new Page('Journal', 'blog', '', document: Document::fromArray($this->feed()), routeKey: 'blog.index');
        $landing->publish();
        self::getContainer()->get(PageRepository::class)->save($landing);
        $this->landingId = $landing->getId();
        $this->activate('editorial');
    }

    public function testOnlyTheNewestPublishedPostOnPageOneLeadsWithoutChangingPagination(): void
    {
        $this->stories();
        $crawler = $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(2, '.blog-card');
        self::assertSelectorCount(1, '.editorial-card--lead');
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Newest story');
        self::assertSame(['Newest story', 'Middle story'], $crawler->filter('.blog-card h2')->each(static fn ($node) => $node->text()));
        self::assertSelectorExists('.editorial-card--lead img[src="'.$this->imageUrl.'/sizes/640"][srcset][sizes][loading="lazy"][alt=""]');
        self::assertSelectorTextNotContains('main', 'Private newer draft');
        self::assertSelectorExists('a[rel="next"][href="/blog?page=2"]');
        self::assertSelectorNotExists('.theme-preview-error');

        $this->browser->request('GET', '/blog?page=2');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.blog-card');
        self::assertSelectorNotExists('.editorial-card--lead');
        self::assertSelectorTextContains('.blog-card h2', 'Oldest story');
        self::assertSelectorExists('.blog-card-placeholder');
        self::assertSelectorExists('a[rel="prev"][href="/blog"]');
        $this->browser->request('GET', '/blog?page=3');
        self::assertResponseStatusCodeSame(404);

        $this->saveLanding(['layout' => 'list']);
        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(2, '.blog-card');
        self::assertSelectorNotExists('.editorial-card--lead');
        self::assertSelectorExists('.blog-card-image img[src="'.$this->imageUrl.'/sizes/640"]');

        $this->saveLanding(['columns' => 2, 'showImage' => false]);
        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.editorial-card--lead');
        self::assertSelectorNotExists('.blog-card-image');
        self::assertSelectorExists('.blog-feed[data-columns="2"]');
    }

    public function testACategoryBlockCanUseEqualCardsWhileTheHomepageKeepsTheThemeLead(): void
    {
        $category = self::getContainer()->get(ManageTaxonomy::class)->save(null, 'category', 'Guides', 'guides');
        $this->stories([$category->id]);
        $page = $this->savePage('Guides', 'guides', $this->feed(['categoryId' => $category->id]));
        $this->browser->request('GET', '/guides');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Middle story');

        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
        $crawler = $this->browser->request('GET', '/admin/editor/pages/'.$page->id);
        $config = json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
        $document = $this->feed(['categoryId' => $category->id, 'cardLayout' => 'equal', 'showPagination' => false]);
        $headers = ['HTTP_X_CSRF_TOKEN' => $config['csrf']];
        $this->browser->jsonRequest('PUT', '/admin/editor/api/pages/'.$page->id, [
            'title' => $page->title, 'slug' => $page->slug, 'version' => $page->version, 'document' => $document,
        ], $headers);
        self::assertResponseIsSuccessful();
        $draft = json_decode($this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
        self::assertSame('equal', $draft['document']['content'][0]['attrs']['settings']['cardLayout']);
        self::assertSame($category->id, $draft['document']['content'][0]['attrs']['settings']['categoryId']);

        $this->browser->request('GET', '/guides');
        self::assertSelectorCount(1, '.editorial-card--lead');
        $this->browser->jsonRequest('POST', '/admin/editor/preview', [
            'pageId' => $page->id, 'title' => $page->title, 'document' => $document,
        ], $headers);
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(2, '.editorial-card');
        self::assertSelectorNotExists('.editorial-card--lead, .theme-preview-error');

        $this->browser->jsonRequest('POST', '/admin/editor/api/pages/'.$page->id.'/publish', [
            'version' => $draft['version'],
        ], $headers);
        self::assertResponseIsSuccessful();
        $this->browser->request('GET', '/guides');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(2, '.editorial-card');
        self::assertSelectorNotExists('.editorial-card--lead, .blog-pagination');
        self::assertSelectorTextContains('.blog-card h2', 'Middle story');
        self::assertSelectorTextNotContains('.blog-feed', 'Newest story');

        $site = self::getContainer()->get(SiteConfiguration::class);
        $site->save($site->get()->version, $this->landingId, []);
        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Newest story');
        $this->browser->request('GET', '/blog/category/guides');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Middle story');

        $pages = self::getContainer()->get(PageEditor::class);
        $current = $pages->get($page->id);
        $restored = $pages->save($current->id, $current->version, $current->title, $current->slug, $this->feed(['categoryId' => $category->id, 'cardLayout' => 'theme']));
        $pages->publish($restored->id, $restored->version);
        $this->browser->request('GET', '/guides');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Middle story');
    }

    public function testEditorialWidePageCanvasFollowsTheNormalDesignPreviewAndApplyWorkflow(): void
    {
        $this->stories();
        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->saveSettings('editorial', ['width' => 'comfortable'], $manager->state()->version);
        $this->activate('editorial');
        $this->savePage('Landing', 'landing', $this->feed());
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
        $this->browser->request('GET', '/admin/appearance/editorial/design');
        self::assertSelectorExists('select[name="theme_design[width]"] option[value="comfortable"][selected]');
        $this->browser->submitForm('Save design', ['theme_design[width]' => 'wide']);
        self::assertResponseRedirects('/admin/appearance/editorial/design', 303);
        $this->browser->request('GET', '/landing?theme_preview=editorial');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.theme-page');
        self::assertStringContainsString('--theme-content-width:1100px', $this->browser->getResponse()->getContent());
        self::assertSelectorNotExists('.theme-preview-error');
        $this->browser->request('GET', '/landing');
        self::assertSelectorExists('.theme-page');
        self::assertStringContainsString('--theme-content-width:800px', $this->browser->getResponse()->getContent());

        $this->browser->request('GET', '/admin/appearance/editorial/design');
        $this->browser->submitForm('Apply saved design');
        self::assertResponseRedirects('/admin/appearance', 303);
        $this->browser->request('GET', '/landing');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.theme-page');
        self::assertStringContainsString('--theme-content-width:1100px', $this->browser->getResponse()->getContent());
        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.theme-archive');
        self::assertStringContainsString('--theme-content-width:1100px', $this->browser->getResponse()->getContent());
        $this->browser->request('GET', '/blog/newest-story');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.theme-post');
        self::assertSelectorNotExists('.theme-page, .theme-archive');
        self::assertStringContainsString('--theme-content-width:1100px', $this->browser->getResponse()->getContent());
    }

    public function testTheDesignChoiceIsPreviewableBeforeApplyingAndDoesNotRewriteTheFeed(): void
    {
        $this->stories();
        $page = self::getContainer()->get(PageEditor::class)->get($this->landingId);
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
        $this->browser->request('GET', '/admin/appearance/editorial/design');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('select[name="theme_design[blogGrid]"] option[value="lead"][selected]');
        self::assertSelectorTextContains('select[name="theme_design[blogGrid]"]', 'Equal stories');
        $this->browser->submitForm('Save design', ['theme_design[blogGrid]' => 'equal']);
        self::assertResponseRedirects('/admin/appearance/editorial/design', 303);
        $this->browser->request('GET', '/blog?theme_preview=editorial');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.theme-preview-banner');
        self::assertSelectorCount(2, '.editorial-card');
        self::assertSelectorNotExists('.editorial-card--lead, .theme-preview-error');
        $this->browser->request('GET', '/blog');
        self::assertSelectorCount(1, '.editorial-card--lead');
        $this->browser->request('GET', '/admin/appearance/editorial/design');
        $this->browser->submitForm('Apply saved design');
        self::assertResponseRedirects('/admin/appearance', 303);
        $this->browser->restart();
        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(2, '.editorial-card');
        self::assertSelectorNotExists('.editorial-card--lead');
        $saved = self::getContainer()->get(PageEditor::class)->get($page->id);
        self::assertSame($page->version, $saved->version);
        self::assertSame($page->document, $saved->document);

        $this->activate('evergreen');
        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(2, '.blog-card');
        self::assertSelectorNotExists('.editorial-card');
    }

    public function testLeadStoriesWorkOnOrdinaryPagesTheHomepageAndFilteredArchives(): void
    {
        $terms = self::getContainer()->get(ManageTaxonomy::class);
        $category = $terms->save(null, 'category', 'Guides', 'guides');
        $tag = $terms->save(null, 'tag', 'PHP', 'php');
        $this->stories([$category->id, $tag->id]);
        $page = $this->savePage('Stories', 'stories', $this->feed(['categoryId' => $category->id]));
        $this->browser->request('GET', '/stories');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Middle story');
        self::assertSelectorCount(2, '.blog-card');
        self::assertSelectorNotExists('.theme-preview-error');

        foreach (['/blog/category/guides', '/blog/tag/php'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseIsSuccessful();
            self::assertSelectorTextContains('.editorial-card--lead h2', 'Middle story');
            self::assertSelectorTextNotContains('.blog-feed', 'Newest story');
        }

        $site = self::getContainer()->get(SiteConfiguration::class);
        $site->save($site->get()->version, $page->id, []);
        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Middle story');

        $site = self::getContainer()->get(SiteConfiguration::class);
        $site->save($site->get()->version, $this->landingId, []);
        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.editorial-card--lead h2', 'Newest story');
        self::assertSelectorExists('a[rel="next"][href="/?page=2"]');
        $this->browser->request('GET', '/?page=2');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('.editorial-card--lead');
        self::assertSelectorTextContains('.blog-card h2', 'Oldest story');
    }

    private function stories(array $taxonomyIds = []): void
    {
        $temporary = tempnam(sys_get_temp_dir(), 'lead-card-');
        if (false === $temporary) {
            throw new \RuntimeException('Cannot create a featured-image fixture.');
        }
        try {
            $image = imagecreatetruecolor(1600, 900);
            imagepng($image, $temporary);
            imagedestroy($image);
            $asset = self::getContainer()->get(MediaLibrary::class)->upload($temporary, 'Story cover.png');
        } finally {
            unlink($temporary);
        }
        $this->imageUrl = '/media/images/'.$asset->id;
        $posts = self::getContainer()->get(PostEditor::class);
        foreach (['Oldest story', 'Middle story', 'Newest story'] as $index => $title) {
            $post = $posts->save(
                bin2hex(random_bytes(16)), 0, $title, strtolower(str_replace(' ', '-', $title)),
                $this->body(), excerpt: 'An introduction to this story.',
                featuredImage: 2 === $index ? ['src' => $this->imageUrl, 'alt' => 'Cover', 'naturalWidth' => 1600, 'naturalHeight' => 900] : null,
                taxonomyIds: $index < 2 ? $taxonomyIds : [],
            );
            $posts->publish($post->id, $post->version);
            self::getContainer()->get(EntityManagerInterface::class)->getConnection()->update('blog_posts', ['published_at' => '2026-01-0'.($index + 1).' 12:00:00'], ['id' => $post->id]);
        }
        $posts->save(bin2hex(random_bytes(16)), 0, 'Private newer draft', 'private-draft', $this->body());
        self::getContainer()->get(EntityManagerInterface::class)->clear();
    }

    private function body(): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Story content.']]],
        ]];
    }

    private function feed(array $settings = []): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => [
                'layout' => 'grid', 'columns' => 3, 'pageSize' => 2, ...$settings,
            ]]],
        ]];
    }

    private function saveLanding(array $settings): void
    {
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->get($this->landingId);
        $saved = $pages->save($page->id, $page->version, $page->title, $page->slug, $this->feed($settings));
        $pages->publish($saved->id, $saved->version);
    }

    private function savePage(string $title, string $slug, array $document): EditorPage
    {
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, $title, $slug, $document);

        return $pages->publish($page->id, $page->version);
    }

    private function activate(string $id): void
    {
        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->activate($id, $manager->state()->version);
    }
}
