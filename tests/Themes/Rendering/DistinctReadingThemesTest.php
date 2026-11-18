<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use App\Blog\Contracts\PostEditor;
use App\Content\Contracts\PageEditor;
use App\Content\Domain\Document;
use App\Content\Domain\Page;
use App\Content\Domain\PageRepository;
use App\Site\Contracts\SiteConfiguration;
use App\Tests\Support\TestDatabase;
use App\Themes\Contracts\ThemeManager;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class DistinctReadingThemesTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $landingId;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'A hidden guide title', 'guide', $this->document('A useful published guide.'), showTitle: false, showDate: false);
        $pages->publish($page->id, $page->version);
        $site = self::getContainer()->get(SiteConfiguration::class);
        $site->save($site->get()->version, null, [[
            'id' => bin2hex(random_bytes(16)), 'type' => 'page', 'target' => $page->id,
            'label' => 'Read the guide', 'children' => [],
        ]]);
        $landing = new Page('The journal', 'blog', '', document: Document::fromArray($this->feed()), routeKey: 'blog.index');
        $landing->publish();
        self::getContainer()->get(PageRepository::class)->save($landing);
        $this->landingId = $landing->getId();
        $posts = self::getContainer()->get(PostEditor::class);
        foreach (['First story', 'Second story'] as $index => $title) {
            $post = $posts->save(bin2hex(random_bytes(16)), 0, $title, 'story-'.$index, $this->document('Published story body.'), excerpt: 'A short public introduction.');
            $posts->publish($post->id, $post->version);
        }
    }

    public static function shells(): iterable
    {
        yield 'personal journal' => ['evergreen', '.evergreen-header', '.evergreen-card'];
        yield 'newspaper' => ['editorial', '.editorial-masthead', '.editorial-card'];
    }

    #[DataProvider('shells')]
    public function testDistinctShellsRetainNavigationContentAndDisplayChoices(string $theme, string $header, string $card): void
    {
        $this->activate($theme);
        foreach (['/guide', '/blog/story-0', '/blog'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseIsSuccessful();
            self::assertSelectorCount(1, $header);
            self::assertSelectorCount(1, 'main#main');
            self::assertSelectorExists($header.' nav[aria-label="Main navigation"] a[href="/guide"]');
            self::assertSelectorNotExists('.theme-preview-error');
        }
        self::assertSelectorCount(1, $card);
        self::assertSelectorExists($card.' .blog-card-copy h2 a');
        $this->browser->request('GET', '/guide');
        self::assertSelectorTextContains('main', 'A useful published guide.');
        self::assertSelectorNotExists('main h1, main .article-header time');
        $this->browser->request('GET', '/blog/story-0');
        self::assertSelectorTextContains('main .post-main', 'Published story body.');
        self::assertSelectorExists('.post-comments');
    }

    public function testEditorialLeadIsOnlyOnPageOneAndCanBeDisabledForAnIndividualFeed(): void
    {
        $this->activate('editorial');
        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.editorial-card--lead');
        self::assertSelectorExists('a[rel="next"][href="/blog?page=2"]');
        self::assertSelectorExists('.editorial-topline + .editorial-wordmark + .editorial-navigation');

        $this->browser->request('GET', '/blog?page=2');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.editorial-card');
        self::assertSelectorNotExists('.editorial-card--lead');
        foreach ([['cardLayout' => 'equal'], ['layout' => 'list']] as $settings) {
            $this->saveFeed($settings);
            $this->browser->request('GET', '/blog');
            self::assertResponseIsSuccessful();
            self::assertSelectorCount(1, '.editorial-card');
            self::assertSelectorNotExists('.editorial-card--lead, .theme-preview-error');
        }

        $this->saveFeed();
        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->saveSettings('editorial', ['blogGrid' => 'equal'], $manager->state()->version);
        $manager->activate('editorial', $manager->state()->version);
        $this->browser->request('GET', '/blog');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.editorial-card');
        self::assertSelectorNotExists('.editorial-card--lead');
    }

    private function activate(string $theme): void
    {
        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->activate($theme, $manager->state()->version);
    }

    private function document(string $text): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]],
        ]];
    }

    private function feed(array $settings = []): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => [
                'layout' => 'grid', 'columns' => 3, 'pageSize' => 1, 'showPagination' => true, ...$settings,
            ]]],
        ]];
    }

    private function saveFeed(array $settings = []): void
    {
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->get($this->landingId);
        $saved = $pages->save($page->id, $page->version, $page->title, $page->slug, $this->feed($settings));
        $pages->publish($saved->id, $saved->version);
    }
}
