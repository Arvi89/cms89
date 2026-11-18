<?php

declare(strict_types=1);

namespace App\Tests\Site\Functional;

use App\Content\Contracts\PageEditor;
use App\Identity\Application\CreateAdministrator;
use App\Tests\Support\TestDatabase;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class SiteSettingsTest extends WebTestCase
{
    private KernelBrowser $browser;

    protected function setUp(): void
    {
        $this->browser = static::createClient();
        $manager = static::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($manager);
        static::getContainer()->get(CreateAdministrator::class)('admin@example.test', 'test-password-123');
    }

    private function login(): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
        self::assertResponseRedirects();
    }

    private function configuration(): array
    {
        $crawler = $this->browser->request('GET', '/admin/site/navigation');
        self::assertResponseIsSuccessful();

        return json_decode($crawler->filter('[data-navigation-config]')->attr('data-navigation-config'), true, flags: JSON_THROW_ON_ERROR);
    }

    private function page(string $title, string $slug, bool $publish): string
    {
        $pages = static::getContainer()->get(PageEditor::class);
        $id = bin2hex(random_bytes(16));
        $page = $pages->save($id, 0, $title, $slug, ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Page content']]],
        ]]);
        if ($publish) {
            $pages->publish($id, $page->version);
        }

        return $id;
    }

    private function save(array $config, array $payload, ?string $csrf = null): array
    {
        $this->browser->jsonRequest('PUT', $config['saveUrl'], $payload, ['HTTP_X_CSRF_TOKEN' => $csrf ?? $config['csrf']]);

        return json_decode($this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
    }

    public function testAdministrationRequiresLoginAndProvidesHomepageAndMenuConfiguration(): void
    {
        $this->browser->request('GET', '/admin/site/navigation');
        self::assertResponseRedirects('http://localhost/login');
        $this->login();
        $published = $this->page('Homepage', 'welcome', true);
        $draft = $this->page('Draft information', 'draft-information', false);
        $config = $this->configuration();
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        self::assertSame(0, $config['site']['version']);
        self::assertNull($config['site']['homepageId']);
        self::assertSame([], $config['site']['items']);
        self::assertNotEmpty($config['csrf']);
        self::assertSame('/admin/site/navigation', $config['saveUrl']);
        self::assertSame('/admin/editor/new', $config['createPageUrl']);
        $targets = array_column($config['targets'], null, 'id');
        self::assertSame('/welcome', $targets[$published]['url']);
        self::assertNull($targets[$draft]['url']);
        self::assertSame('/admin/editor/pages/'.$published, $targets[$published]['editUrl']);
        self::assertSelectorExists('script[type="module"][src^="/editor/editor.js?v="]');
    }

    public function testSavingNestedNavigationIsAtomicAndRejectsStaleVersionsAndInvalidCsrf(): void
    {
        $this->login();
        $homepage = $this->page('Homepage', 'welcome', true);
        $destination = $this->page('Documentation', 'documentation', true);
        $config = $this->configuration();
        $items = [[
            'id' => str_repeat('a', 32), 'type' => 'group', 'target' => null, 'label' => 'Resources', 'children' => [[
                'id' => str_repeat('b', 32), 'type' => 'page', 'target' => $destination, 'label' => 'Documentation', 'children' => [[
                    'id' => str_repeat('c', 32), 'type' => 'url', 'target' => 'https://example.com/docs', 'label' => 'External reference', 'children' => [],
                ]],
            ]],
        ]];
        $payload = ['version' => 0, 'homepageId' => $homepage, 'items' => $items];
        $this->save($config, $payload, 'incorrect');
        self::assertResponseStatusCodeSame(403);
        $saved = $this->save($config, $payload);
        self::assertResponseIsSuccessful();
        self::assertSame(1, $saved['version']);
        self::assertSame($homepage, $saved['homepageId']);
        self::assertSame($items, $saved['items']);

        $this->save($config, ['version' => 0, 'homepageId' => null, 'items' => []]);
        self::assertResponseStatusCodeSame(409);
        $current = $this->configuration()['site'];
        self::assertSame($saved, $current);
    }

    public function testNewUnpublishedHomepageAndUnsafeMenuLinksAreRejectedWithoutSavingAnything(): void
    {
        $this->login();
        $draft = $this->page('Private draft', 'private-draft', false);
        $config = $this->configuration();
        $this->save($config, ['version' => 0, 'homepageId' => $draft, 'items' => []]);
        self::assertResponseStatusCodeSame(422);

        foreach (['javascript:alert(1)', '//external.example/path', '/bad\\path'] as $address) {
            $this->save($config, ['version' => 0, 'homepageId' => null, 'items' => [[
                'id' => str_repeat('a', 32), 'type' => 'url', 'target' => $address, 'label' => 'Unsafe', 'children' => [],
            ]]]);
            self::assertResponseStatusCodeSame(422);
        }
        $current = $this->configuration()['site'];
        self::assertSame(0, $current['version']);
        self::assertNull($current['homepageId']);
        self::assertSame([], $current['items']);
    }
}
