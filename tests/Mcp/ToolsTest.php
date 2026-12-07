<?php

declare(strict_types=1);

namespace App\Tests\Mcp;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Identity\Application\UserView;
use Cms89\Cms\Identity\Infrastructure\Security\UserProvider;
use Cms89\Cms\Mcp\Application\ConnectionContext;
use Cms89\Cms\Mcp\Application\Connections;
use Cms89\Cms\Mcp\UI\Resources\EditorResources;
use Cms89\Cms\Mcp\UI\Tools\ContentTools;
use Cms89\Cms\Mcp\UI\Tools\MediaTools;
use Cms89\Cms\Mcp\UI\Tools\PreviewTools;
use Cms89\Cms\Media\Contracts\GalleryLibrary;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Clock\Clock;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\Clock\MockClock;
use Symfony\Component\Routing\RequestContext;
use Symfony\Component\Routing\RouterInterface;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Security\Core\Authentication\Token\UsernamePasswordToken;

#[Group('database')]
final class ToolsTest extends KernelTestCase
{
    private UserView $editor;
    private ClockInterface $previous;
    private MockClock $clock;

    protected function setUp(): void
    {
        $this->previous = Clock::get();
        $this->clock = new MockClock('2030-01-01 12:00:00 UTC');
        Clock::set($this->clock);
        self::bootKernel();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $this->editor = self::getContainer()->get(ManageUsers::class)->create('editor@mcp.test', 'test-password-123', 'editor', 'Editor', 'mcp-editor');
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        Clock::set($this->previous);
    }

    private function doc(string $text): array
    {
        return ['type' => 'doc', 'version' => 1, 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]]]];
    }

    private function connect(array $scopes = ['read', 'draft', 'preview']): array
    {
        $created = self::getContainer()->get(Connections::class)->create($this->editor->id, 'Test assistant', $scopes, 1, 'https://cms.example.test');
        $user = self::getContainer()->get(UserProvider::class)->loadUserByIdentifier($this->editor->email);
        self::getContainer()->get(TokenStorageInterface::class)->setToken(new UsernamePasswordToken($user, 'cms_mcp', $user->getRoles()));
        self::getContainer()->get(ConnectionContext::class)->bind($created['connection']->id);
        // As the stdio server does on start: links point at the site the connection was made on.
        self::getContainer()->get(RouterInterface::class)->setContext(RequestContext::fromUri($created['connection']->siteUrl));

        return $created;
    }

    private function tools(): ContentTools
    {
        return self::getContainer()->get(ContentTools::class);
    }

    public function testDraftToolsReuseValidationVersionsHistoryAndIdempotentReceiptsWithoutChangingLiveContent(): void
    {
        $connection = $this->connect();
        $tools = $this->tools();
        $created = $tools->create('page', 'Original title', $this->doc('Initial body'), 'mcp-original', requestId: 'create-one');
        self::assertSame($created, $tools->create('page', 'Original title', $this->doc('Initial body'), 'mcp-original', requestId: 'create-one'));
        self::assertSame(1, $tools->search(type: 'page')['total']);
        $pages = self::getContainer()->get(PageEditor::class);
        $live = $pages->publish($created['id'], $created['version']);
        $before = $tools->get('page', $created['id']);
        $updated = $tools->update('page', $created['id'], $before['version'], ['title' => 'Private new title'], requestId: 'update-one');
        self::assertSame($updated, $tools->update('page', $created['id'], $before['version'], ['title' => 'Private new title'], requestId: 'update-one'));
        self::assertSame($before['document'], $tools->get('page', $created['id'])['document']);
        self::assertSame('Original title', self::getContainer()->get(PublishedPages::class)->bySlug('mcp-original')->title);
        try {
            $tools->update('page', $created['id'], $before['version'], ['title' => 'Stale overwrite'], requestId: 'update-two');
            self::fail('Stale edits must fail.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('Content changed', $e->getMessage());
        }
        try {
            $tools->create('page', 'Different title', $this->doc('Other'), 'different-slug', requestId: 'create-one');
            self::fail('A receipt cannot be reused for different data.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('different arguments', $e->getMessage());
        }
        $db = self::getContainer()->get(EntityManagerInterface::class)->getConnection();
        self::assertSame($this->editor->id, $db->fetchOne('SELECT actor_id FROM history_revisions WHERE content_id=? AND content_version=?', [$created['id'], $updated['version']]));
        self::assertSame(2, (int) $db->fetchOne('SELECT COUNT(*) FROM mcp_actions'));
        self::assertSame($connection['connection']->id, $db->fetchOne('SELECT connection_id FROM mcp_actions WHERE request_id=?', ['update-one']));
        self::assertStringNotContainsString($connection['token'], json_encode($db->fetchAllAssociative('SELECT * FROM mcp_connections'), JSON_THROW_ON_ERROR));
    }

    public function testTheShortestCallsWorkAndPointToTheEditor(): void
    {
        $this->connect();
        $tools = $this->tools();
        $content = [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Only the blocks']]]];

        $first = $tools->create('page', 'Opening hours & prices', ['content' => $content]);
        self::assertSame('opening-hours-prices', $first['slug']);
        self::assertSame('https://cms.example.test/admin/editor/pages/'.$first['id'], $first['editUrl']);
        $second = $tools->create('page', 'Opening hours & prices', $content);
        self::assertSame('opening-hours-prices-2', $second['slug'], 'A generated slug never collides.');
        $post = $tools->create('post', 'Opening night', ['content' => $content]);
        self::assertSame('https://cms.example.test/admin/editor/posts/'.$post['id'], $post['editUrl']);

        $both = $tools->search('Opening');
        self::assertNull($both['type']);
        self::assertSame(3, $both['total']);
        self::assertEqualsCanonicalizing(['page', 'page', 'post'], array_column($both['items'], 'type'));
        self::assertSame([$post['editUrl']], array_column($tools->search('night')['items'], 'editUrl'));
        self::assertSame('post', $tools->search(type: 'post')['items'][0]['type']);

        $updated = $tools->update('page', $first['id'], $first['version'], ['document' => ['content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Revised']]]]]]);
        self::assertSame($first['editUrl'], $updated['editUrl']);
        self::assertSame(['type' => 'doc', 'version' => 1], array_intersect_key($tools->get('page', $first['id'])['document'], ['type' => 0, 'version' => 0]));
        self::assertSame('doc', $tools->validate(['content' => $content])['document']['type']);
        try {
            $tools->validate(['content' => [['type' => 'paragraph'], ['type' => 'script']]]);
            self::fail('Unknown blocks are rejected.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('"script" inside "doc". Allowed here: paragraph', $e->getMessage());
        }
        try {
            $tools->search(offset: 990, limit: 20);
            self::fail('Combined searches stop at a fixed depth.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('Set type to page or post', $e->getMessage());
        }
    }

    public function testPostPartialUpdatePreservesDisplaySeoAndReadingSettingsAndRejectsPublicationFields(): void
    {
        $this->connect();
        $post = $this->tools()->create('post', 'A post', $this->doc('A post body'), 'mcp-post', requestId: 'create-post');
        $posts = self::getContainer()->get(PostEditor::class);
        $p = $posts->get($post['id']);
        $series = self::getContainer()->get(\Cms89\Cms\Blog\Application\ManageSeries::class)->save(null, 0, 'A preserved series', 'preserved-series', '');
        $p = $posts->save($p->id, $p->version, $p->title, $p->slug, $p->document, false, false, 'An intentional excerpt', seo: ['title' => 'Search title', 'description' => 'Keep this description'], reading: ['seriesId' => $series['id'], 'showToc' => true]);
        $result = $this->tools()->update('post', $p->id, $p->version, ['document' => $this->doc('Edited body')], requestId: 'edit-post');
        $read = $this->tools()->get('post', $p->id);
        self::assertFalse($read['showTitle']);
        self::assertFalse($read['showDate']);
        self::assertSame('An intentional excerpt', $read['excerpt']);
        self::assertTrue($read['reading']['showToc']);
        self::assertSame($p->seo, $read['seo']);
        $result = $this->tools()->update('post', $p->id, $result['version'], ['seo' => ['title' => 'A better search title'], 'reading' => ['showToc' => false]], requestId: 'nested-post-edit');
        $nested = $this->tools()->get('post', $p->id);
        self::assertSame('Keep this description', $nested['seo']['description']);
        self::assertSame($series['id'], $nested['reading']['seriesId']);
        self::assertFalse($nested['reading']['showToc']);
        try {
            $this->tools()->update('post', $p->id, $result['version'], ['status' => 'published'], requestId: 'illegal-publication');
            self::fail('Publication must not be writable.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('status', $e->getMessage());
        }
        self::assertSame('draft', $this->tools()->get('post', $p->id)['status']);
    }

    public function testReadOnlyConnectionsCannotWriteOrShareAndRevocationIsCheckedOnEveryCall(): void
    {
        $c = $this->connect(['read']);
        self::assertSame(0, $this->tools()->search(type: 'post')['total']);
        try {
            $this->tools()->create('post', 'Forbidden', $this->doc('No'), 'forbidden', requestId: 'not-allowed');
            self::fail('Read only cannot edit.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('draft access', $e->getMessage());
        }
        self::getContainer()->get(Connections::class)->revoke($this->editor->id, $c['connection']->id);
        $this->expectException(\Mcp\Exception\ToolCallException::class);
        $this->expectExceptionMessage('revoked');
        $this->tools()->search(type: 'page');
    }

    public function testExpiredAndChangedAccountsCannotContinueUsingALongRunningConnection(): void
    {
        $this->connect();
        $this->clock->sleep(86401);
        try {
            $this->tools()->search(type: 'page');
            self::fail('Expired token must fail.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('expired', $e->getMessage());
        }
        $this->connect();
        $users = self::getContainer()->get(ManageUsers::class);
        $admin = $users->create('admin@mcp.test', 'test-password-123', 'admin');
        $fresh = $users->get($this->editor->id);
        $users->update($fresh->id, $fresh->email, 'user', true, null, $admin->email, $fresh->version);
        $this->expectException(\Mcp\Exception\ToolCallException::class);
        $this->tools()->search(type: 'page');
    }

    public function testNewEditorStateIsReadBetweenCallsRatherThanFromAnOrmIdentityMap(): void
    {
        $this->connect();
        $p = $this->tools()->create('page', 'Before', $this->doc('Before'), 'mcp-refresh', requestId: 'create-refresh');
        self::assertSame('Before', $this->tools()->get('page', $p['id'])['title']);
        // Another entity manager represents an independent editor tab.
        $em = self::getContainer()->get(EntityManagerInterface::class);
        $other = new \Doctrine\ORM\EntityManager($em->getConnection(), $em->getConfiguration());
        $page = $other->find(\Cms89\Cms\Content\Domain\Page::class, $p['id']);
        $page->reviseDocument('External editor', 'mcp-refresh', \Cms89\Cms\Content\Domain\Document::fromPlainText('External edit'));
        $other->flush();
        $other->clear();
        self::assertSame('External editor', $this->tools()->get('page', $p['id'])['title']);
    }

    public function testPreviewScopeCreatesAnIdempotentSignedSnapshotAndCanRevokeIt(): void
    {
        $this->connect(['read', 'draft']);
        $p = $this->tools()->create('post', 'Preview post', $this->doc('Saved preview body'), 'mcp-preview', requestId: 'create-preview');
        $previews = self::getContainer()->get(PreviewTools::class);
        try {
            $previews->share('post', $p['id'], $p['version'], requestId: 'missing-scope');
            self::fail('Preview scope is required.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('preview access', $e->getMessage());
        }
        $this->connect();
        $one = $previews->share('post', $p['id'], $p['version'], requestId: 'share-one');
        $two = $previews->share('post', $p['id'], $p['version'], requestId: 'share-one');
        self::assertSame($one, $two);
        self::assertStringContainsString('/preview/', $one['preview']['url']);
        self::assertSame($p['version'], $this->tools()->get('post', $p['id'])['version']);
        $previews->revoke('post', $p['id'], requestId: 'revoke-one');
        self::assertSame(1, (int) self::getContainer()->get(EntityManagerInterface::class)->getConnection()->fetchOne('SELECT COUNT(*) FROM blog_posts'));
        self::assertSame(0, (int) self::getContainer()->get(EntityManagerInterface::class)->getConnection()->fetchOne('SELECT COUNT(*) FROM publishing_previews'));
    }

    public function testMediaAndGalleryToolsReturnValidReusableBlocksAndPluginContextReflectsEnablement(): void
    {
        $this->connect();
        $path = tempnam(sys_get_temp_dir(), 'mcp-media-');
        $image = imagecreatetruecolor(19, 17);
        imagepng($image, $path);
        imagedestroy($image);
        try {
            $asset = self::getContainer()->get(MediaLibrary::class)->upload($path, 'Example.png');
        } finally {
            unlink($path);
        }
        $media = self::getContainer()->get(MediaTools::class);
        $found = $media->search('Example', 'image');
        self::assertSame($asset->id, $found['items'][0]['id']);
        $node = $media->get($asset->id)['block'];
        $post = $this->tools()->create('post', 'An illustrated draft', $this->doc('Illustration body'), 'illustrated-draft', requestId: 'featured-create');
        $post = $this->tools()->update('post', $post['id'], $post['version'], ['featuredImage' => ['src' => $node['attrs']['src'], 'alt' => 'Original alt']], requestId: 'featured-set');
        $post = $this->tools()->update('post', $post['id'], $post['version'], ['featuredImage' => ['alt' => 'Improved alt']], requestId: 'featured-alt');
        $featured = $this->tools()->get('post', $post['id'])['featuredImage'];
        self::assertSame($node['attrs']['src'], $featured['src']);
        self::assertSame('Improved alt', $featured['alt']);
        $this->tools()->update('post', $post['id'], $post['version'], ['featuredImage' => null], requestId: 'featured-clear');
        self::assertNull($this->tools()->get('post', $post['id'])['featuredImage']);

        self::assertSame($asset->id, basename($node['attrs']['src']));
        $gallery = self::getContainer()->get(GalleryLibrary::class)->create('A shared gallery', [['src' => $node['attrs']['src'], 'alt' => 'A photograph']]);
        $block = $media->gallery($gallery->id)['block'];
        self::assertSame($gallery->id, $block['attrs']['galleryId']);
        $document = ['version' => 1, 'type' => 'doc', 'content' => [$node, $block]];
        self::assertSame('doc', $this->tools()->validate($document)['document']['type']);
        $resources = self::getContainer()->get(EditorResources::class);
        $plugins = self::getContainer()->get(PluginManager::class);
        self::assertNotContains('contact.form', array_column($resources->editorContext()['dynamicBlocks'], 'name'));
        $state = $plugins->get('contact-form');
        $plugins->enable('contact-form', $state->version);
        self::assertContains('contact.form', array_column($resources->editorContext()['dynamicBlocks'], 'name'));
        $state = $plugins->get('contact-form');
        $plugins->disable('contact-form', $state->version);
        self::assertNotContains('contact.form', array_column($resources->editorContext()['dynamicBlocks'], 'name'));
        self::assertStringContainsString('expectedVersion', $resources->guide());
    }
}
