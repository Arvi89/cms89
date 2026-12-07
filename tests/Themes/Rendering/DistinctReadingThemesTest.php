<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Domain\Document;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageRepository;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\Cms\Themes\Application\ThemeManager;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class DistinctReadingThemesTest extends WebTestCase
{
    private KernelBrowser $browser;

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
        $landing = new Page('The journal', 'blog', '', document: Document::fromArray([
            'version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => ['layout' => 'grid']]],
            ],
        ]), routeKey: 'blog.index');
        $landing->publish();
        self::getContainer()->get(PageRepository::class)->save($landing);
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'Story', 'story', $this->document('Published story body.'));
        $posts->publish($post->id, $post->version);
    }

    public static function shells(): iterable
    {
        yield 'personal journal' => ['evergreen', '.evergreen-header', 'nav', '.evergreen-card'];
        yield 'newspaper' => ['editorial', '.editorial-masthead', '.editorial-topline + .editorial-wordmark + nav.editorial-navigation', '.editorial-card'];
    }

    #[DataProvider('shells')]
    public function testDistinctShellsRetainNavigationContentAndDisplayChoices(string $theme, string $header, string $navigation, string $card): void
    {
        $manager = self::getContainer()->get(ThemeManager::class);
        $manager->activate($theme, $manager->state()->version);
        foreach (['/guide', '/blog/story', '/blog'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseIsSuccessful();
            self::assertSelectorCount(1, $header);
            self::assertSelectorCount(1, 'main#main');
            self::assertSelectorExists($header.' '.$navigation.'[aria-label="Main navigation"] a[href="/guide"]');
            self::assertSelectorNotExists('.theme-preview-error');
        }
        self::assertSelectorCount(1, $card);
        self::assertSelectorExists($card.' .blog-card-copy h2 a');
        $this->browser->request('GET', '/guide');
        self::assertSelectorTextContains('main', 'A useful published guide.');
        self::assertSelectorNotExists('main h1, main .article-header time');
        $this->browser->request('GET', '/blog/story');
        self::assertSelectorTextContains('main .post-main', 'Published story body.');
        self::assertSelectorExists('.post-comments');
    }

    private function document(string $text): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]],
        ]];
    }
}
