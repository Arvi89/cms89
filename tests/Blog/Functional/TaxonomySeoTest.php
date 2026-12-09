<?php

declare(strict_types=1);

namespace App\Tests\Blog\Functional;

use App\Tests\Support\TestDatabase;
use App\Tests\Support\TestNetwork;
use Cms89\Cms\Blog\Application\ManageTaxonomy;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Blog\Contracts\TaxonomyCatalog;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

#[Group('database')]
final class TaxonomySeoTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $csrf;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        $em = self::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($em);
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
        $crawler = $this->browser->request('GET', '/admin/editor/posts/new');
        self::assertResponseIsSuccessful();
        $config = json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
        $this->csrf = $config['csrf'];
    }

    private function document(): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A useful article.']]]]];
    }

    private function payload(string $slug = 'a-story'): array
    {
        return ['version' => 0, 'title' => 'A story', 'slug' => $slug, 'document' => $this->document()];
    }

    private function savePost(array $payload): array
    {
        $id = bin2hex(random_bytes(16));
        $this->browser->jsonRequest('PUT', '/admin/editor/api/posts/'.$id, $payload, ['HTTP_X_CSRF_TOKEN' => $this->csrf]);
        self::assertResponseIsSuccessful();

        return json_decode($this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
    }

    public function testEditorsManageTopicsWithFormsAndTheEditorReceivesTheSameCatalog(): void
    {
        $this->browser->request('GET', '/admin/taxonomy/category/new');
        self::assertResponseIsSuccessful();
        $this->browser->submitForm('Save category', ['taxonomy[name]' => 'News', 'taxonomy[slug]' => 'news']);
        self::assertResponseRedirects('/admin/taxonomy?type=category');
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main', 'News');
        $terms = self::getContainer()->get(TaxonomyCatalog::class);
        $category = $terms->bySlug('category', 'news');
        self::assertNotNull($category);
        $crawler = $this->browser->request('GET', '/admin/editor/posts/new');
        $config = json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
        self::assertSame($category->id, $config['taxonomyTerms'][0]['id']);
        $this->browser->request('GET', '/admin/taxonomy/'.$category->id.'/edit');
        $form = $this->browser->getCrawler()->selectButton('Save category')->form();
        $form['taxonomy[name]'] = 'Updates';
        $form['taxonomy[slug]'] = 'updates';
        $form['taxonomy[version]'] = (string) ($category->version + 1);
        $this->browser->submit($form);
        self::assertResponseStatusCodeSame(409);
        $this->browser->request('GET', '/admin/taxonomy/'.$category->id.'/edit');
        $this->browser->submitForm('Save category', ['taxonomy[name]' => 'Updates', 'taxonomy[slug]' => 'updates']);
        self::assertResponseStatusCodeSame(303);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main', 'Updates');
        $this->browser->submitForm('Delete');
        self::assertResponseStatusCodeSame(303);
        self::assertNull(self::getContainer()->get(TaxonomyCatalog::class)->find($category->id));
        $this->browser->restart();
        $this->browser->request('GET', '/admin/taxonomy');
        self::assertResponseRedirects('/login');
    }

    public function testPublicArchivesAndSharingMetadataOnlyUsePublishedSnapshots(): void
    {
        $manage = self::getContainer()->get(ManageTaxonomy::class);
        $news = $manage->save(null, 'category', 'News', 'news');
        $guides = $manage->save(null, 'category', 'Guides', 'guides');
        $php = $manage->save(null, 'tag', 'PHP', 'php');
        $payload = [...$this->payload(), 'taxonomyIds' => [$news->id, $php->id], 'seo' => [
            'title' => 'A <better> search title', 'description' => 'A useful search description.',
            'socialTitle' => 'A sharing title', 'socialDescription' => 'A sharing summary.',
        ]];
        $post = $this->savePost($payload);
        $this->browser->jsonRequest('POST', '/admin/editor/api/posts/'.$post['id'].'/publish', ['version' => $post['version']], ['HTTP_X_CSRF_TOKEN' => $this->csrf]);
        self::assertResponseIsSuccessful();
        $published = json_decode($this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
        $this->browser->jsonRequest('PUT', '/admin/editor/api/posts/'.$post['id'], [
            ...$payload, 'version' => $published['version'], 'taxonomyIds' => [$guides->id],
            'seo' => ['title' => 'Private SEO replacement', 'noIndex' => true],
        ], ['HTTP_X_CSRF_TOKEN' => $this->csrf]);
        self::assertResponseIsSuccessful();
        $this->browser->restart();
        $this->browser->request('GET', '/blog/a-story');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('title', 'A <better> search title');
        self::assertSelectorExists('link[rel="canonical"][href="http://localhost/blog/a-story"]');
        self::assertSelectorExists('meta[name="description"][content="A useful search description."]');
        self::assertSelectorExists('meta[property="og:title"][content="A sharing title"]');
        self::assertSelectorExists('meta[name="twitter:description"][content="A sharing summary."]');
        self::assertSelectorNotExists('meta[name="robots"]');
        self::assertSelectorExists('a[href="/blog/category/news"]');
        self::assertSelectorNotExists('a[href="/blog/category/guides"]');
        $this->browser->request('GET', '/blog/category/news');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.blog-card');
        self::assertSelectorExists('.blog-card a[href="/blog/a-story"]');
        $this->browser->request('GET', '/blog/tag/php');
        self::assertSelectorCount(1, '.blog-card');
        $this->browser->request('GET', '/blog/category/guides');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(0, '.blog-card');
        $this->browser->request('GET', '/blog/category/missing');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', '/blog/category/news?page=2');
        self::assertResponseStatusCodeSame(404);
    }

    public function testSitemapIncludesCanonicalLivePagesAndPostsAndRespectsPublishedNoIndex(): void
    {
        $pages = self::getContainer()->get(PageEditor::class);
        $home = $pages->save(bin2hex(random_bytes(16)), 0, 'Welcome', 'welcome', $this->document(), seo: ['title' => 'Welcome search title']);
        $home = $pages->publish($home->id, $home->version);
        $hidden = $pages->save(bin2hex(random_bytes(16)), 0, 'Hidden page', 'hidden-page', $this->document(), seo: ['noIndex' => true]);
        $pages->publish($hidden->id, $hidden->version);
        $site = self::getContainer()->get(SiteConfiguration::class);
        $settings = $site->get();
        $site->save($settings->version, $home->id, $settings->items);
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'A story', 'a-story', $this->document());
        $post = $posts->publish($post->id, $post->version);
        $posts->save($post->id, $post->version, $post->title, $post->slug, $post->document, seo: ['noIndex' => true]);
        $this->browser->restart();
        $this->browser->request('GET', '/');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('link[rel="canonical"][href="http://localhost/"]');
        self::assertSelectorTextContains('title', 'Welcome search title');
        $this->browser->request('GET', '/sitemap.xml');
        self::assertResponseIsSuccessful();
        self::assertResponseHeaderSame('Content-Type', 'application/xml; charset=UTF-8');
        $xml = new \SimpleXMLElement($this->browser->getResponse()->getContent());
        $urls = [];
        foreach ($xml->url as $url) {
            $urls[] = (string) $url->loc;
        }
        self::assertContains('http://localhost/', $urls);
        self::assertContains('http://localhost/blog/a-story', $urls);
        self::assertNotContains('http://localhost/welcome', $urls);
        self::assertNotContains('http://localhost/hidden-page', $urls);
        $post = self::getContainer()->get(PostEditor::class)->get($post->id);
        self::getContainer()->get(PostEditor::class)->publish($post->id, $post->version);
        $this->browser->request('GET', '/blog/a-story');
        self::assertSelectorExists('meta[name="robots"][content="noindex,follow"]');
        $this->browser->request('GET', '/sitemap.xml');
        self::assertStringNotContainsString('/blog/a-story', $this->browser->getResponse()->getContent());
    }

    public function testBlogSitemapUsesPublishedSlugsDatesAndTaxonomyAssignments(): void
    {
        $container = self::getContainer();
        $taxonomies = $container->get(ManageTaxonomy::class);
        $zeta = $taxonomies->save(null, 'category', 'Zeta', 'zeta');
        $alpha = $taxonomies->save(null, 'category', 'Alpha', 'alpha');
        $tag = $taxonomies->save(null, 'tag', 'News', 'news');
        $draftTerm = $taxonomies->save(null, 'tag', 'Draft only', 'draft-only');

        $posts = $container->get(PostEditor::class);
        $hidden = $posts->save(bin2hex(random_bytes(16)), 0, 'Unlisted story', 'unlisted-story', $this->document(), taxonomyIds: [$zeta->id, $alpha->id, $tag->id], seo: ['noIndex' => true]);
        $hidden = $posts->publish($hidden->id, $hidden->version);
        $posts->save($hidden->id, $hidden->version, 'New private title', 'unlisted-draft', $this->document(), taxonomyIds: [$draftTerm->id]);
        $live = $posts->save(bin2hex(random_bytes(16)), 0, 'Public story', 'public-story', $this->document());
        $live = $posts->publish($live->id, $live->version);
        $posts->save($live->id, $live->version, 'Draft replacement', 'private-draft-slug', $this->document());

        $publishedAt = new \DateTimeImmutable('2026-01-06 10:05:00');
        $container->get(EntityManagerInterface::class)->getConnection()->update('blog_posts', [
            'published_updated_at' => null,
            'published_at' => $publishedAt->format('Y-m-d H:i:s'),
        ], ['id' => $live->id]);

        $this->browser->restart();
        $this->browser->request('GET', '/sitemap.xml');
        self::assertResponseIsSuccessful();
        $xml = new \SimpleXMLElement($this->browser->getResponse()->getContent());
        $blogEntries = [];
        foreach ($xml->url as $entry) {
            $url = (string) $entry->loc;
            if (str_starts_with($url, 'http://localhost/blog')) {
                $blogEntries[$url] = (string) $entry->lastmod;
            }
        }
        self::assertSame([
            'http://localhost/blog/public-story',
            'http://localhost/blog/category/alpha',
            'http://localhost/blog/category/zeta',
            'http://localhost/blog/tag/news',
        ], array_keys($blogEntries));
        self::assertNotSame('', $blogEntries['http://localhost/blog/public-story']);
        self::assertEquals($publishedAt, new \DateTimeImmutable($blogEntries['http://localhost/blog/public-story']));
    }

    public function testHttpRejectsUnsafeSeoUnknownTermsAndMissingCsrf(): void
    {
        $this->savePost($this->payload('valid'));
        foreach ([
            ['seo' => ['noIndex' => 'true']],
            ['seo' => ['socialImage' => ['src' => 'https://outside.example/image.png']]],
            ['taxonomyIds' => [str_repeat('f', 32)]],
        ] as $bad) {
            $this->browser->jsonRequest('PUT', '/admin/editor/api/posts/'.bin2hex(random_bytes(16)), [...$this->payload(), ...$bad], ['HTTP_X_CSRF_TOKEN' => $this->csrf]);
            self::assertResponseStatusCodeSame(422);
        }
        $this->browser->jsonRequest('PUT', '/admin/editor/api/posts/'.bin2hex(random_bytes(16)), $this->payload());
        self::assertResponseStatusCodeSame(403);
    }
}
