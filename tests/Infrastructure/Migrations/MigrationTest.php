<?php

declare(strict_types=1);

namespace App\Tests\Infrastructure\Migrations;

use App\Tests\Support\TestDatabase;
use Doctrine\DBAL\Connection;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Process\Process;

final class MigrationTest extends KernelTestCase
{
    private string $database;
    private string $project;
    private Connection $connection;

    protected function setUp(): void
    {
        $this->project = self::bootKernel()->getProjectDir();
        $database = tempnam(sys_get_temp_dir(), 'cms89-migration-');
        if (false === $database) {
            throw new \RuntimeException('Unable to create an isolated migration database.');
        }
        $this->database = $database;
        $this->connection = TestDatabase::isolatedSqlite($database);
    }

    protected function tearDown(): void
    {
        $this->connection->close();
        unlink($this->database);
        parent::tearDown();
    }

    public function testFreshDatabaseMigratesToTheCurrentMappings(): void
    {
        $this->migrate();
        $tables = $this->connection->createSchemaManager()->listTableNames();
        foreach (['content_pages', 'identity_users', 'media_assets', 'media_folders', 'content_media_references', 'blog_posts', 'blog_media_references', 'blog_comments', 'blog_taxonomy_terms', 'blog_post_taxonomies', 'content_patterns', 'pattern_media_references', 'history_revisions', 'identity_account_settings', 'identity_account_tokens', 'theme_settings', 'theme_area_media_references'] as $table) {
            self::assertContains($table, $tables);
        }
        $this->console('doctrine:schema:validate');
        $this->migrate();
    }

    public function testUpgradePreservesPublishedSnapshotsAndBackfillsMediaVisibility(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102153212');
        $publishedId = str_repeat('1', 32);
        $draftId = str_repeat('2', 32);
        $timestamp = '2026-01-01 12:00:00';
        foreach ([$publishedId => 'published', $draftId => 'draft'] as $id => $status) {
            $this->connection->insert('content_pages', [
                'id' => $id, 'title' => 'Legacy title', 'slug' => 'legacy-'.$status,
                'content' => 'Original public text', 'status' => $status,
                'created_at' => $timestamp, 'updated_at' => $timestamp,
                'published_at' => 'published' === $status ? $timestamp : null,
            ]);
        }
        $this->connection->insert('identity_users', [
            'id' => str_repeat('3', 32), 'email' => 'existing@example.test',
            'password_hash' => 'existing-hash', 'roles' => '["ROLE_ADMIN"]',
        ]);
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102191349');

        $draftImage = str_repeat('a', 64).'.png';
        $liveImage = str_repeat('b', 64).'.png';
        $privateImage = str_repeat('c', 64).'.png';
        $draft = $this->document($draftImage);
        $published = $this->document($liveImage);
        $this->connection->update('content_pages', [
            'title' => 'Private title', 'slug' => 'private-url', 'content' => 'New private text',
            'draft_document' => json_encode($draft, JSON_THROW_ON_ERROR),
            'published_document' => json_encode($published, JSON_THROW_ON_ERROR),
        ], ['id' => $publishedId]);
        // An unpublished page may still contain an old document; it must never grant public access.
        $this->connection->update('content_pages', [
            'draft_document' => json_encode($this->document($privateImage), JSON_THROW_ON_ERROR),
            'published_document' => json_encode($published, JSON_THROW_ON_ERROR),
        ], ['id' => $draftId]);

        $this->migrate();
        $page = $this->connection->createQueryBuilder()->select('*')->from('content_pages')
            ->where('id = :id')->setParameter('id', $publishedId)->executeQuery()->fetchAssociative();
        self::assertIsArray($page);
        self::assertSame('Private title', $page['title']);
        self::assertSame('Legacy title', $page['published_title']);
        self::assertSame('legacy-published', $page['published_slug']);
        self::assertSame('Original public text', $page['published_content']);
        self::assertSame($draft, json_decode($page['draft_document'], true, flags: JSON_THROW_ON_ERROR));
        self::assertSame($published, json_decode($page['published_document'], true, flags: JSON_THROW_ON_ERROR));

        $this->assertReference($publishedId, $draftImage, true, false);
        $this->assertReference($publishedId, $liveImage, false, true);
        $this->assertReference($draftId, $privateImage, true, false);
        self::assertSame(3, (int) $this->connection->createQueryBuilder()->select('COUNT(*)')
            ->from('content_media_references')->executeQuery()->fetchOne());
        self::assertSame(1, (int) $page['show_title']);
        self::assertSame(1, (int) $page['show_date']);
        self::assertSame(1, (int) $page['published_show_title']);
        self::assertSame(1, (int) $page['published_show_date']);
        self::assertSame(1, (int) $this->connection->fetchOne('SELECT active FROM identity_users'));
        self::assertSame(1, (int) $this->connection->fetchOne('SELECT version FROM identity_users'));
        self::assertSame('["ROLE_ADMIN"]', $this->connection->fetchOne('SELECT roles FROM identity_users'));
        self::assertSame('existing-hash', $this->connection->createQueryBuilder()
            ->select('password_hash')->from('identity_users')->executeQuery()->fetchOne());
        $this->console('doctrine:schema:validate');
        // Exercise the generated down/up pair and repeat the data backfill.
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102191349');
        $this->migrate();
        $this->assertReference($publishedId, $liveImage, false, true);
    }

    public function testDisplayUpgradeKeepsTheCurrentHomepageDateHidden(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102205057');
        $id = str_repeat('d', 32);
        $this->connection->insert('content_pages', [
            'id' => $id, 'title' => 'Home', 'slug' => 'home',
            'content' => 'Welcome', 'status' => 'published',
            'created_at' => '2026-01-01 12:00:00', 'updated_at' => '2026-01-01 12:00:00',
            'published_at' => '2026-01-01 12:00:00',
        ]);
        $this->connection->insert('site_settings', [
            'id' => 'site', 'homepage_id' => $id, 'version' => 1, 'items' => '[]',
        ]);
        $this->migrate();
        $page = $this->connection->fetchAssociative('SELECT show_title, show_date, published_show_title, published_show_date FROM content_pages WHERE id = ?', [$id]);
        self::assertSame([1, 0, 1, 0], array_map(intval(...), array_values($page)));
        $this->console('doctrine:schema:validate');
    }

    public function testBlogFeaturePageIsPublishedAndEditedContentSurvivesDowngradeAndUpgrade(): void
    {
        $this->migrate();
        $page = $this->connection->fetchAssociative("SELECT * FROM content_pages WHERE route_key = 'blog.index'");
        self::assertIsArray($page);
        self::assertSame('Blog', $page['title']);
        self::assertSame('blog', $page['published_slug']);
        self::assertSame('published', $page['status']);
        self::assertSame(0, (int) $page['published_show_date']);
        self::assertNotEmpty(json_decode($page['published_document'], true, flags: JSON_THROW_ON_ERROR)['content']);
        $this->connection->update('content_pages', ['title' => 'My edited Blog'], ['id' => $page['id']]);
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102220521');
        $this->migrate();
        self::assertSame('My edited Blog', $this->connection->fetchOne("SELECT title FROM content_pages WHERE route_key = 'blog.index'"));
        self::assertSame($page['id'], $this->connection->fetchOne("SELECT id FROM content_pages WHERE route_key = 'blog.index'"));
        self::assertSame(1, (int) $this->connection->fetchOne("SELECT COUNT(*) FROM content_pages WHERE route_key = 'blog.index'"));
        $this->console('doctrine:schema:validate');
    }

    public function testArchiveBecomesAnExplicitBlockWithoutPublishingPrivateContentOrDuplicatingBlocks(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102222745');
        $page = $this->connection->fetchAssociative("SELECT * FROM content_pages WHERE route_key = 'blog.index'");
        self::assertIsArray($page);
        $private = ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Private introduction']]],
        ]];
        $this->connection->update('content_pages', ['draft_document' => json_encode($private, JSON_THROW_ON_ERROR)], ['id' => $page['id']]);
        $this->migrate();
        $updated = $this->connection->fetchAssociative('SELECT * FROM content_pages WHERE id = ?', [$page['id']]);
        $draft = json_decode($updated['draft_document'], true, flags: JSON_THROW_ON_ERROR);
        $live = json_decode($updated['published_document'], true, flags: JSON_THROW_ON_ERROR);
        self::assertSame('Private introduction', $draft['content'][0]['content'][0]['text']);
        self::assertSame('Stories, notes, and ideas worth sharing.', $live['content'][0]['content'][0]['text']);
        self::assertSame('blog.posts', $draft['content'][1]['attrs']['name']);
        self::assertSame('list', $live['content'][1]['attrs']['settings']['layout']);
        self::assertSame(10, $live['content'][1]['attrs']['settings']['pageSize']);
        self::assertGreaterThan((int) $page['draft_version'], (int) $updated['draft_version']);
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102222745');
        $this->migrate();
        $live = json_decode($this->connection->fetchOne('SELECT published_document FROM content_pages WHERE id = ?', [$page['id']]), true, flags: JSON_THROW_ON_ERROR);
        self::assertCount(2, $live['content']);
        $this->console('doctrine:schema:validate');
    }

    public function testFeatureUpgradeSeedsDraftRevisionsWithoutPublishingAndKeepsExistingAccountsVerified(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102224532');
        $page = $this->connection->fetchAssociative("SELECT * FROM content_pages WHERE route_key = 'blog.index'");
        self::assertIsArray($page);
        $private = ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Private draft snapshot']]],
        ]];
        $this->connection->update('content_pages', [
            'title' => 'Private draft title', 'draft_document' => json_encode($private, JSON_THROW_ON_ERROR),
            'show_title' => 0, 'show_date' => 0,
        ], ['id' => $page['id']]);
        $this->connection->insert('identity_users', [
            'id' => str_repeat('e', 32), 'email' => 'existing@example.test',
            'password_hash' => 'existing-hash', 'roles' => '["ROLE_USER"]',
        ]);
        $postId = str_repeat('f', 32);
        $this->connection->insert('blog_posts', [
            'id' => $postId, 'title' => 'Draft post', 'slug' => 'draft-post',
            'document' => json_encode($private, JSON_THROW_ON_ERROR), 'text' => 'Private draft snapshot',
            'excerpt' => 'Draft summary', 'show_title' => 1, 'show_date' => 0,
            'published_show_title' => 1, 'published_show_date' => 1, 'status' => 'draft',
            'created_at' => '2026-01-01 12:00:00', 'updated_at' => '2026-01-02 12:00:00',
        ]);
        $this->migrate();
        $snapshot = json_decode($this->connection->fetchOne('SELECT snapshot FROM history_revisions WHERE content_id = ?', [$page['id']]), true, flags: JSON_THROW_ON_ERROR);
        self::assertSame('Private draft title', $snapshot['title']);
        self::assertSame($private, $snapshot['document']);
        self::assertFalse($snapshot['showTitle']);
        self::assertFalse($snapshot['showDate']);
        self::assertFalse($snapshot['seo']['noIndex']);
        self::assertSame($page['published_document'], $this->connection->fetchOne('SELECT published_document FROM content_pages WHERE id = ?', [$page['id']]));
        $post = json_decode($this->connection->fetchOne('SELECT snapshot FROM history_revisions WHERE content_id = ?', [$postId]), true, flags: JSON_THROW_ON_ERROR);
        self::assertSame('Draft summary', $post['excerpt']);
        self::assertNull($post['featuredImage']);
        self::assertSame([], $post['taxonomyIds']);
        self::assertSame(1, (int) $this->connection->fetchOne('SELECT email_verified FROM identity_users'));
        self::assertSame('existing-hash', $this->connection->fetchOne('SELECT password_hash FROM identity_users'));
        self::assertSame('["ROLE_USER"]', $this->connection->fetchOne('SELECT roles FROM identity_users'));
        self::assertNull($this->connection->fetchOne('SELECT published_updated_at FROM blog_posts WHERE id = ?', [$postId]));
        self::assertNotNull($this->connection->fetchOne('SELECT published_updated_at FROM content_pages WHERE id = ?', [$page['id']]));
        $this->console('doctrine:schema:validate');
    }

    public function testSidebarUpgradePreservesAppliedThemeSettingsAndStartsWithEmptySnapshots(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102235758');
        $settings = '{"accent":"#123456"}';
        $this->connection->insert('theme_settings', [
            'id' => 'site', 'version' => 7, 'active_id' => 'editorial',
            'settings_by_id' => '{"editorial":{"accent":"#abcdef"}}', 'active_settings' => $settings,
        ]);
        $this->migrate();
        $row = $this->connection->fetchAssociative('SELECT * FROM theme_settings');
        self::assertSame('editorial', $row['active_id']);
        self::assertSame(7, (int) $row['version']);
        self::assertSame($settings, $row['active_settings']);
        self::assertSame([], json_decode($row['areas_by_id'], true, flags: JSON_THROW_ON_ERROR));
        self::assertSame([], json_decode($row['active_areas'], true, flags: JSON_THROW_ON_ERROR));
        $this->console('doctrine:schema:validate');
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261102235758');
        $this->migrate();
        self::assertSame($settings, $this->connection->fetchOne('SELECT active_settings FROM theme_settings'));
    }

    public function testPageSidebarUpgradeKeepsExistingContentAndThemeAreasUnchanged(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261103093453');
        $id = str_repeat('9', 32);
        $document = json_encode($this->document(str_repeat('a', 64).'.png'), JSON_THROW_ON_ERROR);
        $this->connection->insert('content_pages', [
            'id' => $id, 'title' => 'Existing page', 'slug' => 'existing-page', 'content' => 'Kept content',
            'draft_document' => $document, 'published_document' => $document, 'published_title' => 'Published page',
            'published_slug' => 'existing-page', 'published_content' => 'Kept content', 'status' => 'published',
            'created_at' => '2026-01-01 12:00:00', 'updated_at' => '2026-01-01 12:00:00', 'published_at' => '2026-01-01 12:00:00',
        ]);
        $areas = '{"mainSidebar":[]}';
        $this->connection->insert('theme_settings', [
            'id' => 'appearance', 'active_id' => 'editorial', 'version' => 4,
            'settings_by_id' => '{}', 'active_settings' => '{}', 'areas_by_id' => '{"editorial":'.$areas.'}', 'active_areas' => $areas,
        ]);
        $this->migrate();
        $row = $this->connection->fetchAssociative('SELECT * FROM content_pages WHERE id = ?', [$id]);
        self::assertSame($document, $row['draft_document']);
        self::assertSame($document, $row['published_document']);
        self::assertSame('Published page', $row['published_title']);
        self::assertSame('[]', $row['sidebar']);
        self::assertSame('[]', $row['published_sidebar']);
        $theme = $this->connection->fetchAssociative('SELECT * FROM theme_settings');
        self::assertSame($areas, $theme['active_areas']);
        self::assertSame('[]', $theme['variations_by_id']);
        self::assertSame('[]', $theme['active_variations']);
        self::assertSame(4, (int) $theme['version']);
        $this->console('doctrine:schema:validate');
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261103093453');
        $this->migrate();
        self::assertSame($document, $this->connection->fetchOne('SELECT published_document FROM content_pages WHERE id = ?', [$id]));
        self::assertSame($areas, $this->connection->fetchOne('SELECT active_areas FROM theme_settings'));
    }

    public function testMediaUpgradePreservesImagesAndCollectionsAndAllowsExternalVideos(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261103113930');
        $folder = str_repeat('9', 32);
        $image = str_repeat('a', 64).'.png';
        $timestamp = '2026-01-01 12:00:00';
        $this->connection->insert('media_folders', ['id' => $folder, 'name' => 'Existing collection', 'scope' => 'site']);
        $original = [
            'id' => $image, 'blob_key' => $image, 'name' => 'An existing image.png', 'search_name' => 'an existing image.png',
            'mime_type' => 'image/png', 'width' => 800, 'height' => 600, 'bytes' => 5432,
            'folder_id' => $folder, 'scope' => 'site', 'created_at' => $timestamp,
        ];
        $this->connection->insert('media_assets', $original);
        $this->migrate();
        $row = $this->connection->fetchAssociative('SELECT * FROM media_assets WHERE id = ?', [$image]);
        foreach ($original as $key => $value) {
            self::assertSame($value, $row[$key]);
        }
        self::assertNull($row['source_url']);
        self::assertSame('Existing collection', $this->connection->fetchOne('SELECT name FROM media_folders WHERE id = ?', [$folder]));
        $this->connection->insert('media_assets', [
            ...$original, 'id' => str_repeat('b', 64).'.vid', 'blob_key' => null, 'mime_type' => 'video/youtube',
            'width' => 0, 'height' => 0, 'bytes' => 0, 'source_url' => 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
        ]);
        self::assertSame(2, (int) $this->connection->fetchOne('SELECT COUNT(*) FROM media_assets'));
        $this->console('doctrine:schema:validate');
    }

    public function testSiteIdentityAndUrlHistoryUpgradePreservesExistingNavigationAndMedia(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261103151358');
        $items = json_encode([[
            'id' => str_repeat('1', 32), 'type' => 'url', 'target' => 'https://example.test/resources',
            'label' => 'Resources', 'children' => [],
        ]], JSON_THROW_ON_ERROR);
        $this->connection->insert('site_settings', [
            'id' => 'site', 'version' => 7, 'homepage_id' => null, 'items' => $items,
        ]);
        $image = str_repeat('a', 64).'.png';
        $media = [
            'id' => $image, 'blob_key' => $image, 'name' => 'Kept image.png', 'search_name' => 'kept image.png',
            'mime_type' => 'image/png', 'width' => 640, 'height' => 480, 'bytes' => 4321,
            'folder_id' => null, 'scope' => 'site', 'created_at' => '2026-01-01 12:00:00', 'source_url' => null,
        ];
        $this->connection->insert('media_assets', $media);
        $this->migrate();
        $settings = $this->connection->fetchAssociative('SELECT * FROM site_settings WHERE id = ?', ['site']);
        self::assertSame(7, $settings['version']);
        self::assertSame($items, $settings['items']);
        self::assertNull($settings['homepage_id']);
        self::assertSame([], json_decode($settings['identity'], true, flags: JSON_THROW_ON_ERROR));
        self::assertSame(0, (int) $this->connection->fetchOne('SELECT COUNT(*) FROM site_url_history'));
        $saved = $this->connection->fetchAssociative('SELECT * FROM media_assets WHERE id = ?', [$image]);
        foreach ($media as $key => $value) {
            self::assertSame($value, $saved[$key]);
        }
        $this->connection->insert('site_url_history', [
            'path' => '/former-url', 'target_type' => 'page', 'target_id' => str_repeat('2', 32),
            'recorded_at' => '2026-01-01 12:00:00',
        ]);
        self::assertSame('/former-url', $this->connection->fetchOne('SELECT path FROM site_url_history'));
        $this->console('doctrine:schema:validate');
    }

    public function testUsernameUpgradePreservesAccountsAndAssignsUniquePrivateSafeHandles(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261104161911');
        $ids = [str_repeat('7', 32), str_repeat('8', 32)];
        foreach ($ids as $index => $id) {
            $this->connection->insert('identity_users', [
                'id' => $id, 'email' => 'private-'.$index.'@example.test',
                'password_hash' => 'existing-hash-'.$index, 'roles' => '["ROLE_USER"]',
                'active' => $index, 'version' => 4, 'display_name' => 'Same display name', 'email_verified' => $index,
            ]);
        }

        $this->migrate();
        $rows = $this->connection->fetchAllAssociative('SELECT * FROM identity_users ORDER BY id');
        self::assertCount(2, $rows);
        foreach ($rows as $index => $row) {
            self::assertSame($ids[$index], $row['id']);
            self::assertSame('user-'.$ids[$index], $row['username']);
            self::assertSame('private-'.$index.'@example.test', $row['email']);
            self::assertSame('existing-hash-'.$index, $row['password_hash']);
            self::assertSame('Same display name', $row['display_name']);
            self::assertSame('["ROLE_USER"]', $row['roles']);
            self::assertSame($index, (int) $row['active']);
            self::assertSame($index, (int) $row['email_verified']);
            self::assertSame(4, (int) $row['version']);
        }
        self::assertNotSame($rows[0]['username'], $rows[1]['username']);
        $this->console('doctrine:schema:validate');
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261104161911');
        self::assertSame(2, (int) $this->connection->fetchOne('SELECT COUNT(*) FROM identity_users'));
        $this->migrate();
        self::assertSame(array_column($rows, 'username'), $this->connection->fetchFirstColumn('SELECT username FROM identity_users ORDER BY id'));
    }

    public function testAiUpgradeMovesTheConfirmedChoiceIntoAiSettingsAndStripsPluginCopies(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261206120000');
        $this->pluginState('ai-moderation', [
            'provider' => 'mistral', 'model' => 'mistral-small-latest', 'aiEnabled' => false, 'sharedConfigured' => true,
            'keyRevision' => 3, 'automaticCommentsReady' => true, 'rules' => 'Be kind.', 'action' => 'hold',
        ]);
        $this->pluginState('editorial-review', ['provider' => 'anthropic', 'model' => 'claude-haiku-4-5', 'keyRevision' => 1]);
        $this->pluginState('classifieds', ['aiProvider' => 'openai', 'aiModel' => 'gpt-4o', 'title' => 'Swap shop']);
        $this->pluginState('contact-form', ['provider' => 'kept-because-it-is-not-ai']);

        $this->migrate();
        self::assertSame(
            ['id' => 'ai', 'version' => 1, 'enabled' => 0, 'provider' => 'mistral', 'model' => 'mistral-small-latest', 'key_revision' => 0],
            array_map(static fn (mixed $value): mixed => is_numeric($value) ? (int) $value : $value, $this->connection->fetchAssociative('SELECT id, version, enabled, provider, model, key_revision FROM ai_settings')),
        );
        // Moderation saved before the processing choice existed keeps running in the background.
        self::assertSame(['rules' => 'Be kind.', 'action' => 'hold', 'processing' => 'background'], $this->pluginSettings('ai-moderation'));
        self::assertSame([], $this->pluginSettings('editorial-review'));
        self::assertSame(['title' => 'Swap shop'], $this->pluginSettings('classifieds'));
        self::assertSame(['provider' => 'kept-because-it-is-not-ai'], $this->pluginSettings('contact-form'));
        $this->console('doctrine:schema:validate');

        $this->migrate('Cms89\\Cms\\Migrations\\Version20261206120000');
        self::assertNotContains('ai_settings', $this->connection->createSchemaManager()->listTableNames());
        $this->migrate();
        self::assertSame(0, (int) $this->connection->fetchOne('SELECT COUNT(*) FROM ai_settings'));
    }

    public function testAiUpgradeWithoutAConfirmedChoiceStartsFromTheFirstPluginThatHadOne(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261206120000');
        $this->pluginState('ai-moderation', ['provider' => 'openai', 'model' => 'gpt-4o-mini', 'processing' => 'request']);
        $this->pluginState('editorial-review', ['provider' => 'unknown', 'model' => 'gpt-4o']);
        $this->pluginState('events', ['aiProvider' => 'anthropic', 'aiModel' => 'claude-haiku-4-5']);

        $this->migrate();
        $row = $this->connection->fetchAssociative('SELECT enabled, provider, model FROM ai_settings');
        self::assertIsArray($row);
        self::assertSame(['enabled' => 1, 'provider' => 'anthropic', 'model' => 'claude-haiku-4-5'], [...$row, 'enabled' => (int) $row['enabled']]);
        self::assertSame(['processing' => 'request'], $this->pluginSettings('ai-moderation'));
        self::assertSame([], $this->pluginSettings('events'));
    }

    public function testAiUpgradeOfASiteThatNeverUsedAiLeavesAiSettingsEmpty(): void
    {
        $this->migrate('Cms89\\Cms\\Migrations\\Version20261206120000');
        $this->pluginState('ai-moderation', []);
        $this->migrate();
        self::assertSame(0, (int) $this->connection->fetchOne('SELECT COUNT(*) FROM ai_settings'));
        self::assertSame([], $this->pluginSettings('ai-moderation'));
    }

    /** @param array<string, mixed> $settings */
    private function pluginState(string $id, array $settings): void
    {
        $this->connection->insert('plugin_states', ['id' => $id, 'version' => 2, 'enabled' => 0, 'settings' => json_encode((object) $settings, JSON_THROW_ON_ERROR)]);
    }

    /** @return array<string, mixed> */
    private function pluginSettings(string $id): array
    {
        return json_decode((string) $this->connection->fetchOne('SELECT settings FROM plugin_states WHERE id = ?', [$id]), true, flags: JSON_THROW_ON_ERROR);
    }

    private function assertReference(string $pageId, string $assetId, bool $draft, bool $published): void
    {
        $reference = $this->connection->createQueryBuilder()->select('draft', 'published')
            ->from('content_media_references')->where('page_id = :page')->andWhere('asset_id = :asset')
            ->setParameter('page', $pageId)->setParameter('asset', $assetId)->executeQuery()->fetchAssociative();
        self::assertIsArray($reference);
        self::assertSame($draft, (bool) $reference['draft']);
        self::assertSame($published, (bool) $reference['published']);
    }

    private function document(string $asset): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'image', 'attrs' => ['src' => '/media/images/'.$asset]],
        ]];
    }

    private function migrate(string $version = 'latest'): void
    {
        $this->console('doctrine:migrations:migrate', $version, '--allow-no-migration');
    }

    private function console(string ...$arguments): void
    {
        $process = new Process([PHP_BINARY, $this->project.'/bin/console', ...$arguments, '--no-interaction'], $this->project, [
            'APP_ENV' => 'test', 'APP_DEBUG' => '1', 'DATABASE_URL' => 'sqlite:///'.$this->database,
        ]);
        $process->setTimeout(60);
        $process->mustRun();
        self::assertTrue($process->isSuccessful(), $process->getOutput().$process->getErrorOutput());
    }
}
