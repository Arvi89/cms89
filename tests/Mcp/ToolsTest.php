<?php

declare(strict_types=1);

namespace App\Tests\Mcp;

use App\Backups\Contracts\BackupData;
use App\Blog\Contracts\PostEditor;
use App\Content\Contracts\PageEditor;
use App\Content\Contracts\PublishedPages;
use App\Identity\Application\ManageUsers;
use App\Identity\Application\UserView;
use App\Identity\Infrastructure\Security\UserProvider;
use App\Mcp\Application\ConnectionContext;
use App\Mcp\Application\Connections;
use App\Mcp\UI\Resources\EditorResources;
use App\Mcp\UI\Tools\ContentTools;
use App\Mcp\UI\Tools\MediaTools;
use App\Mcp\UI\Tools\PreviewTools;
use App\Media\Contracts\GalleryLibrary;
use App\Media\Contracts\MediaLibrary;
use App\Plugins\Contracts\PluginManager;
use App\Tests\Support\TestDatabase;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Clock\Clock;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\Clock\MockClock;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Security\Core\Authentication\Token\UsernamePasswordToken;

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
        $created = $tools->create('create-one', 'page', 'Original title', 'mcp-original', $this->doc('Initial body'));
        self::assertSame($created, $tools->create('create-one', 'page', 'Original title', 'mcp-original', $this->doc('Initial body')));
        self::assertSame(1, $tools->search('page')['total']);
        $pages = self::getContainer()->get(PageEditor::class);
        $live = $pages->publish($created['id'], $created['version']);
        $before = $tools->get('page', $created['id']);
        $updated = $tools->update('update-one', 'page', $created['id'], $before['version'], ['title' => 'Private new title']);
        self::assertSame($updated, $tools->update('update-one', 'page', $created['id'], $before['version'], ['title' => 'Private new title']));
        self::assertSame($before['document'], $tools->get('page', $created['id'])['document']);
        self::assertSame('Original title', self::getContainer()->get(PublishedPages::class)->bySlug('mcp-original')->title);
        try {
            $tools->update('update-two', 'page', $created['id'], $before['version'], ['title' => 'Stale overwrite']);
            self::fail('Stale edits must fail.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('Content changed', $e->getMessage());
        }
        try {
            $tools->create('create-one', 'page', 'Different title', 'different-slug', $this->doc('Other'));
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

    public function testPostPartialUpdatePreservesDisplaySeoAndReadingSettingsAndRejectsPublicationFields(): void
    {
        $this->connect();
        $post = $this->tools()->create('create-post', 'post', 'A post', 'mcp-post', $this->doc('A post body'));
        $posts = self::getContainer()->get(PostEditor::class);
        $p = $posts->get($post['id']);
        $series = self::getContainer()->get(\App\Blog\Application\ManageSeries::class)->save(null, 0, 'A preserved series', 'preserved-series', '');
        $p = $posts->save($p->id, $p->version, $p->title, $p->slug, $p->document, false, false, 'An intentional excerpt', seo: ['title' => 'Search title', 'description' => 'Keep this description'], reading: ['seriesId' => $series['id'], 'showToc' => true]);
        $result = $this->tools()->update('edit-post', 'post', $p->id, $p->version, ['document' => $this->doc('Edited body')]);
        $read = $this->tools()->get('post', $p->id);
        self::assertFalse($read['showTitle']);
        self::assertFalse($read['showDate']);
        self::assertSame('An intentional excerpt', $read['excerpt']);
        self::assertTrue($read['reading']['showToc']);
        self::assertSame($p->seo, $read['seo']);
        $result = $this->tools()->update('nested-post-edit', 'post', $p->id, $result['version'], ['seo' => ['title' => 'A better search title'], 'reading' => ['showToc' => false]]);
        $nested = $this->tools()->get('post', $p->id);
        self::assertSame('Keep this description', $nested['seo']['description']);
        self::assertSame($series['id'], $nested['reading']['seriesId']);
        self::assertFalse($nested['reading']['showToc']);
        try {
            $this->tools()->update('illegal-publication', 'post', $p->id, $result['version'], ['status' => 'published']);
            self::fail('Publication must not be writable.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('status', $e->getMessage());
        }
        self::assertSame('draft', $this->tools()->get('post', $p->id)['status']);
    }

    public function testReadOnlyConnectionsCannotWriteOrShareAndRevocationIsCheckedOnEveryCall(): void
    {
        $c = $this->connect(['read']);
        self::assertSame(0, $this->tools()->search('post')['total']);
        try {
            $this->tools()->create('not-allowed', 'post', 'Forbidden', 'forbidden', $this->doc('No'));
            self::fail('Read only cannot edit.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('draft access', $e->getMessage());
        }
        self::getContainer()->get(Connections::class)->revoke($this->editor->id, $c['connection']->id);
        $this->expectException(\Mcp\Exception\ToolCallException::class);
        $this->expectExceptionMessage('revoked');
        $this->tools()->search('page');
    }

    public function testExpiredAndChangedAccountsCannotContinueUsingALongRunningConnection(): void
    {
        $this->connect();
        $this->clock->sleep(86401);
        try {
            $this->tools()->search('page');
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
        $this->tools()->search('page');
    }

    public function testNewEditorStateIsReadBetweenCallsRatherThanFromAnOrmIdentityMap(): void
    {
        $this->connect();
        $p = $this->tools()->create('create-refresh', 'page', 'Before', 'mcp-refresh', $this->doc('Before'));
        self::assertSame('Before', $this->tools()->get('page', $p['id'])['title']);
        // Another entity manager represents an independent editor tab.
        $em = self::getContainer()->get(EntityManagerInterface::class);
        $other = new \Doctrine\ORM\EntityManager($em->getConnection(), $em->getConfiguration());
        $page = $other->find(\App\Content\Domain\Page::class, $p['id']);
        $page->reviseDocument('External editor', 'mcp-refresh', \App\Content\Domain\Document::fromPlainText('External edit'));
        $other->flush();
        $other->clear();
        self::assertSame('External editor', $this->tools()->get('page', $p['id'])['title']);
    }

    public function testPreviewScopeCreatesAnIdempotentSignedSnapshotAndCanRevokeIt(): void
    {
        $this->connect(['read', 'draft']);
        $p = $this->tools()->create('create-preview', 'post', 'Preview post', 'mcp-preview', $this->doc('Saved preview body'));
        $previews = self::getContainer()->get(PreviewTools::class);
        try {
            $previews->share('missing-scope', 'post', $p['id'], $p['version']);
            self::fail('Preview scope is required.');
        } catch (\Mcp\Exception\ToolCallException $e) {
            self::assertStringContainsString('preview access', $e->getMessage());
        }
        $this->connect();
        $one = $previews->share('share-one', 'post', $p['id'], $p['version']);
        $two = $previews->share('share-one', 'post', $p['id'], $p['version']);
        self::assertSame($one, $two);
        self::assertStringContainsString('/preview/', $one['preview']['url']);
        self::assertSame($p['version'], $this->tools()->get('post', $p['id'])['version']);
        $previews->revoke('revoke-one', 'post', $p['id']);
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
        $post = $this->tools()->create('featured-create', 'post', 'An illustrated draft', 'illustrated-draft', $this->doc('Illustration body'));
        $post = $this->tools()->update('featured-set', 'post', $post['id'], $post['version'], ['featuredImage' => ['src' => $node['attrs']['src'], 'alt' => 'Original alt']]);
        $post = $this->tools()->update('featured-alt', 'post', $post['id'], $post['version'], ['featuredImage' => ['alt' => 'Improved alt']]);
        $featured = $this->tools()->get('post', $post['id'])['featuredImage'];
        self::assertSame($node['attrs']['src'], $featured['src']);
        self::assertSame('Improved alt', $featured['alt']);
        $this->tools()->update('featured-clear', 'post', $post['id'], $post['version'], ['featuredImage' => null]);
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
        $tables = self::getContainer()->get(BackupData::class)->export();
        self::assertArrayNotHasKey('mcp_connections', $tables);
        self::assertArrayNotHasKey('mcp_actions', $tables);
    }
}
