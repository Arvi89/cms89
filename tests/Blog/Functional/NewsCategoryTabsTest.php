<?php

declare(strict_types=1);

namespace App\Tests\Blog\Functional;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Application\ManageTaxonomy;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Contracts\PageEditor;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class NewsCategoryTabsTest extends WebTestCase
{
    public function testThePaginatedFeedKeepsItsTagAndFiltersWithinTheSamePage(): void
    {
        $client = self::createClient();
        $container = self::getContainer();
        TestDatabase::reset($container->get(EntityManagerInterface::class));
        $taxonomy = $container->get(ManageTaxonomy::class);
        $local = $taxonomy->save(null, 'tag', 'Local', 'local')->id;
        $shops = $taxonomy->save(null, 'category', 'Shops', 'shops')->id;
        $events = $taxonomy->save(null, 'category', 'Events', 'events')->id;
        $remote = $taxonomy->save(null, 'category', 'Global', 'global')->id;
        $this->post('Shop one', 'shop-one', [$shops, $local]);
        $this->post('Shop two', 'shop-two', [$shops, $local]);
        $this->post('Local event', 'local-event', [$events, $local]);
        $this->post('Only global', 'only-global', [$remote]);
        $this->post('Unpublished global', 'unpublished-global', [$remote, $local], false);

        $pages = $container->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Neighbourhood news', 'neighbourhood-news', $this->document([
            ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => [
                'showPagination' => true, 'categoryTabs' => true, 'allCategoriesLabel' => 'Toutes les rubriques', 'pageSize' => 1, 'tagId' => $local,
            ]]],
        ]));
        $pages->publish($page->id, $page->version);

        $client->request('GET', '/neighbourhood-news');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('[data-feed-tabs] a[aria-current]', 'Toutes les rubriques');
        self::assertSelectorCount(3, '[data-feed-tabs] a');
        self::assertSelectorExists('[data-feed-tabs] a[href="/neighbourhood-news?category=shops"]');
        self::assertSelectorExists('script[src^="/bundles/cms89cms/feed-navigation.js"]');

        $client->request('GET', '/neighbourhood-news?category=shops');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('[data-feed-tabs] a[aria-current]', 'Shops');
        self::assertSelectorTextContains('.blog-card', 'Shop');
        self::assertSelectorExists('a[rel="next"][href="/neighbourhood-news?category=shops&page=2"]');

        $client->request('GET', '/neighbourhood-news?category=shops&page=2');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('[data-feed-tabs] a[aria-current]', 'Shops');
        self::assertSelectorNotExists('a[rel="next"]');
        self::assertSelectorExists('a[rel="prev"][href="/neighbourhood-news?category=shops"]');

        $client->request('GET', '/neighbourhood-news?category=events');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.blog-card', 'Local event');

        $client->request('GET', '/neighbourhood-news?category[]=shops');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('[data-feed-tabs] a[aria-current]', 'Toutes les rubriques');
    }

    private function post(string $title, string $slug, array $terms, bool $publish = true): void
    {
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, $title, $slug, $this->document([
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $title]]],
        ]), taxonomyIds: $terms);
        if ($publish) {
            $posts->publish($post->id, $post->version);
        }
    }

    private function document(array $content): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => $content];
    }
}
