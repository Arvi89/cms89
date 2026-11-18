<?php

declare(strict_types=1);

namespace App\Tests\Blog\Functional;

use App\Blog\Application\ManageTaxonomy;
use App\Blog\Contracts\PostEditor;
use App\Blog\Contracts\TaxonomyCatalog;
use App\Content\Contracts\PageEditor;
use App\Identity\Application\CreateAdministrator;
use App\Site\Contracts\SiteConfiguration;
use App\Tests\Support\TestDatabase;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class TaxonomySeoTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $csrf;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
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
