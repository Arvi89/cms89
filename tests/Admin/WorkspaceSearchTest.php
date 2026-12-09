<?php

declare(strict_types=1);

namespace App\Tests\Admin;

use App\Tests\Support\TestDatabase;
use App\Tests\Support\TestNetwork;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Media\Contracts\GalleryLibrary;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Patterns\Contracts\PatternLibrary;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

#[Group('database')]
final class WorkspaceSearchTest extends WebTestCase
{
    private const URL = '/admin/workspace/search';
    private const DOCUMENT = [
        'version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Publication content.']]],
        ],
    ];

    private KernelBrowser $browser;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $users = self::getContainer()->get(ManageUsers::class);
        $users->create('search-editor@example.test', 'test-password-123', 'editor');
        $users->create('search-reader@example.test', 'test-password-123', 'user', 'Reader', 'search-reader');
    }

    public function testEditorFindsPagesAndPostsWithCurrentDraftStatusAndEditorLinks(): void
    {
        $page = self::getContainer()->get(PageEditor::class)->save(bin2hex(random_bytes(16)), 0, 'Launch page', 'launch', self::DOCUMENT);
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'Original launch post', 'launch-post', self::DOCUMENT);
        $post = $posts->publish($post->id, $post->version);
        $posts->save($post->id, $post->version, 'Updated launch post', 'launch-post', self::DOCUMENT);
        $this->login('editor');

        $this->browser->request('GET', '/admin/pages');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('[data-workspace-search-open][aria-haspopup="dialog"]');
        self::assertSelectorExists('[data-workspace-search] a[href="/admin/editor/new"]');
        self::assertSelectorExists('[data-workspace-search] a[href="/admin/publishing"]');
        self::assertSelectorExists('[data-workspace-search] a[href="/admin/media?view=upload"]');
        self::assertSelectorExists('[data-workspace-search] a[href="/admin/media?view=galleries"]');
        self::assertSelectorNotExists('[data-workspace-search] a[href="/admin/plugins"]');

        $this->browser->request('GET', self::URL.'?q=LAUNCH');
        self::assertResponseIsSuccessful();
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('private'));
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        self::assertSame([
            ['label' => 'Launch page', 'detail' => 'Page · Draft', 'url' => '/admin/editor/pages/'.$page->id],
            ['label' => 'Updated launch post', 'detail' => 'Post · Unpublished changes', 'url' => '/admin/editor/posts/'.$post->id],
        ], $this->response()['items']);
        $this->browser->request('GET', self::URL.'?q=launch-post');
        self::assertCount(1, $this->response()['items'], 'Search matches slugs as well as titles.');
    }

    public function testSearchLimitsMatchesAndKeepsAPathToTheFullLibrary(): void
    {
        $pages = self::getContainer()->get(PageEditor::class);
        foreach (range(1, 6) as $index) {
            $pages->save(bin2hex(random_bytes(16)), 0, 'Launch '.$index, 'launch-'.$index, self::DOCUMENT);
        }
        $this->login('editor');
        $this->browser->request('GET', self::URL.'?q=Launch');
        self::assertResponseIsSuccessful();
        self::assertCount(5, $this->response()['items']);
        self::assertSame([['label' => 'All matching pages', 'url' => '/admin/pages?q=Launch']], $this->response()['more']);

        $this->browser->request('GET', self::URL.'?q=%20');
        self::assertResponseIsSuccessful();
        self::assertSame(['items' => [], 'more' => []], $this->response());
        $this->browser->request('GET', self::URL.'?q='.str_repeat('a', 201));
        self::assertResponseStatusCodeSame(400);
    }

    public function testGuestsAndMembersCannotReadWorkspaceSearchResults(): void
    {
        $this->browser->request('GET', self::URL.'?q=draft');
        self::assertResponseRedirects('http://localhost/login');
        $this->login('reader');
        $this->browser->request('GET', self::URL.'?q=draft');
        self::assertResponseStatusCodeSame(403);
    }

    public function testPluginSettingsAreDiscoverableThroughSearchAndTheirNavigationParent(): void
    {
        self::getContainer()->get(ManageUsers::class)->create('search-admin@example.test', 'test-password-123', 'admin');
        $this->login('admin');
        $this->browser->request('GET', '/admin/pages');
        self::assertSelectorExists('.sidebar a[href="/admin/plugins"]');
        self::assertSelectorNotExists('.sidebar-subitems');
        self::assertSelectorExists('[data-workspace-search] a[href="/admin/plugins/contact-form"]');

        $crawler = $this->browser->request('GET', '/admin/plugins');
        $this->browser->click($crawler->filter('.sidebar-subitems a[href="/admin/plugins/contact-form"]')->link());
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.sidebar-subitems a[href="/admin/plugins/contact-form"][aria-current="page"]');
        self::assertSelectorExists('.breadcrumbs a[href="/admin/plugins#plugin-contact-form"]');
        self::assertSelectorTextContains('.breadcrumbs [aria-current="page"]', 'Contact form');
    }

    public function testMediaMatchesOpenTheInspectorAndLinkToTheFullFilteredLibrary(): void
    {
        $media = self::getContainer()->get(MediaLibrary::class);
        foreach (range(1, 7) as $number) {
            $item = $media->addVideo('https://vimeo.com/2751'.$number, 'Recording '.$number);
            $item = $media->update($item->id, $item->version, $item->name, caption: 'Field tape 100%');
            if (7 === $number) {
                $media->archive($item->id, $item->version);
            }
        }
        $this->login('editor');
        $this->browser->request('GET', self::URL, ['q' => 'FIELD TAPE 100%']);
        self::assertResponseIsSuccessful();
        $results = $this->response();
        self::assertCount(5, $results['items']);
        self::assertSame([['label' => 'All matching media', 'url' => '/admin/media?q=FIELD%20TAPE%20100%25']], $results['more']);
        foreach ($results['items'] as $result) {
            self::assertSame('Media · Video', $result['detail']);
            self::assertMatchesRegularExpression('~^/admin/media\?asset=[a-f0-9]{64}\.vid&q=FIELD%20TAPE%20100%25$~', $result['url']);
            self::assertNotSame('Recording 7', $result['label']);
        }
        $this->browser->request('GET', self::URL, ['q' => 'Recording 7']);
        self::assertSame([], $this->response()['items']);
    }

    public function testWorkspaceSearchFindsReusableContentAndGatesAdministratorTasks(): void
    {
        $pattern = self::getContainer()->get(PatternLibrary::class)->save(null, 0, 'Workshop callout', self::DOCUMENT);
        $file = tempnam(sys_get_temp_dir(), 'cms89-field-study');
        imagewebp(imagecreatetruecolor(64, 48), $file);
        $image = self::getContainer()->get(MediaLibrary::class)->upload($file, 'Field study.webp');
        @unlink($file);
        $gallery = self::getContainer()->get(GalleryLibrary::class)->create('Workshop photos', [['src' => '/media/images/'.$image->id, 'alt' => 'Field study']]);
        self::getContainer()->get(ManageUsers::class)->create('search-admin@example.test', 'test-password-123', 'admin');
        $this->login('editor');
        $this->browser->request('GET', self::URL, ['q' => 'Workshop']);
        self::assertResponseIsSuccessful();
        self::assertSame([
            ['label' => 'Workshop photos', 'detail' => 'Gallery', 'url' => '/admin/media?view=galleries&gallery='.$gallery->id.'&q=Workshop'],
            ['label' => 'Workshop callout', 'detail' => 'Pattern', 'url' => '/admin/patterns/'.$pattern->id],
        ], $this->response()['items']);
        foreach (['CAPTCHA', 'Mosaic'] as $query) {
            $this->browser->request('GET', self::URL, ['q' => $query]);
            self::assertSame([], $this->response()['items']);
        }
        $this->browser->request('GET', '/admin');
        self::assertSelectorNotExists('[data-workspace-search] a[href$="#restore-backup"]');

        $this->login('admin');
        $this->browser->request('GET', self::URL, ['q' => 'CAPTCHA']);
        self::assertContains('/admin/plugins?q=CAPTCHA#plugin-captcha', array_column($this->response()['items'], 'url'));
        $this->browser->request('GET', self::URL, ['q' => 'Mosaic']);
        self::assertContains('/admin/appearance/mosaic/design', array_column($this->response()['items'], 'url'));
        $crawler = $this->browser->request('GET', '/admin');
        $this->browser->click($crawler->filter('[data-workspace-search] a[href$="#restore-backup"]')->link());
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('#restore-backup', 'Restore from an archive');
    }

    private function login(string $role): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', [
            '_username' => 'search-'.$role.'@example.test', '_password' => 'test-password-123',
        ]);
        self::assertResponseRedirects();
    }

    private function response(): array
    {
        return json_decode((string) $this->browser->getResponse()->getContent(), true, flags: \JSON_THROW_ON_ERROR);
    }
}
