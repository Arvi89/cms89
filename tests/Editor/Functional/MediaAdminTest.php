<?php

declare(strict_types=1);

namespace App\Tests\Editor\Functional;

use App\Identity\Application\CreateAdministrator;
use App\Tests\Support\TestDatabase;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\HttpFoundation\File\UploadedFile;

final class MediaAdminTest extends WebTestCase
{
    private KernelBrowser $browser;
    private ?string $file = null;

    protected function setUp(): void
    {
        $this->browser = static::createClient();
        $em = static::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($em);
        static::getContainer()->get(CreateAdministrator::class)('admin@example.test', 'test-password-123');
    }

    protected function tearDown(): void
    {
        if (null !== $this->file && is_file($this->file)) {
            unlink($this->file);
        }
        parent::tearDown();
    }

    private function login(): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
        self::assertResponseRedirects();
    }

    private function response(): array
    {
        return json_decode($this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
    }

    public function testMediaScreenRequiresAuthenticationAndHasItsOwnNavigation(): void
    {
        $this->browser->request('GET', '/admin/media');
        self::assertResponseRedirects('http://localhost/login');
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/pages');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('nav[aria-label="Workspace"] a[href="/admin/media"]:not([aria-current])');
        self::assertSelectorExists('nav[aria-label="Workspace"] a[href="/admin/pages"][aria-current="page"]');

        $crawler = $this->browser->click($crawler->selectLink('Media')->link());
        self::assertResponseIsSuccessful();
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        self::assertSelectorExists('nav[aria-label="Workspace"] a[href="/admin/media"][aria-current="page"]');
        self::assertSelectorExists('nav[aria-label="Workspace"] a[href="/admin/pages"]:not([aria-current])');
        self::assertSelectorTextContains('.breadcrumbs', 'Media');
        self::assertSelectorTextNotContains('.breadcrumbs', 'Edit page');
        self::assertSelectorExists('script[type="module"][src^="/editor/editor.js?v="]');
        self::assertSelectorExists('link[rel="stylesheet"][href^="/editor/editor.css?v="]');
        $config = json_decode($crawler->filter('[data-media-config]')->attr('data-media-config'), true, flags: JSON_THROW_ON_ERROR);
        self::assertNotEmpty($config['csrf']);
        self::assertArrayNotHasKey('page', $config);
        self::assertSame('/admin/editor/media', $config['mediaLibraryUrl']);
        self::assertSame('/admin/editor/media/folders', $config['mediaFoldersUrl']);
        self::assertSame('/admin/editor/media/folders/{id}', $config['mediaFolderUrl']);
        self::assertSame('/admin/editor/media/items/{id}', $config['mediaMoveUrl']);
        self::assertSame('/admin/editor/pages/{id}', $config['pageEditUrl']);
        self::assertSame('/admin/editor/images', $config['imageUploadUrl']);
        self::assertSame('/media/images/{id}/sizes/320', $config['mediaThumbnailUrl']);
    }

    public function testMediaScreenConfigurationUploadsAndOrganizesImagesWithoutCreatingAPage(): void
    {
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/media');
        $config = json_decode($crawler->filter('[data-media-config]')->attr('data-media-config'), true, flags: JSON_THROW_ON_ERROR);
        $headers = ['HTTP_X_CSRF_TOKEN' => $config['csrf']];
        $this->browser->jsonRequest('POST', $config['mediaFoldersUrl'], ['name' => 'Editorial'], $headers);
        self::assertResponseStatusCodeSame(201);
        $folder = $this->response();
        $this->file = tempnam(sys_get_temp_dir(), 'cms-media-admin-');
        file_put_contents($this->file, base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aX1cAAAAASUVORK5CYII='));
        $this->browser->request('POST', $config['imageUploadUrl'], ['folderId' => $folder['id']], [
            'image' => new UploadedFile($this->file, 'Editorial image.png', 'image/png', test: true),
        ], [...$headers, 'HTTP_ACCEPT' => 'application/json', 'CONTENT_TYPE' => 'multipart/form-data']);
        self::assertResponseStatusCodeSame(201);
        $image = $this->response();
        self::assertSame($folder['id'], $image['folderId']);
        self::assertSame([], $image['usages']);
        $this->browser->request('GET', str_replace('{id}', $image['id'], $config['mediaThumbnailUrl']));
        self::assertResponseIsSuccessful();
        self::assertStringStartsWith('image/', $this->browser->getResponse()->headers->get('Content-Type'));

        $this->browser->request('GET', $config['mediaLibraryUrl'], ['folderId' => $folder['id']]);
        self::assertResponseIsSuccessful();
        self::assertSame($image['id'], $this->response()['items'][0]['id']);
        $this->browser->jsonRequest('PUT', str_replace('{id}', $folder['id'], $config['mediaFolderUrl']), ['name' => 'Brand'], $headers);
        self::assertResponseIsSuccessful();
        self::assertSame('Brand', $this->response()['name']);
        $this->browser->jsonRequest('PATCH', str_replace('{id}', $image['id'], $config['mediaMoveUrl']), ['folderId' => null], $headers);
        self::assertResponseIsSuccessful();
        self::assertNull($this->response()['folderId']);
        $this->browser->request('GET', $config['mediaLibraryUrl'], ['folderId' => 'unfiled', 'search' => 'Editorial']);
        self::assertResponseIsSuccessful();
        self::assertSame(1, $this->response()['total']);
        self::assertSame($image['src'], $this->response()['items'][0]['src']);
        $this->browser->request('GET', '/admin/pages');
        self::assertSelectorTextContains('[data-result-count]', '0 pages');
    }
}
