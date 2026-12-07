<?php

declare(strict_types=1);

namespace App\Tests\Mcp;

use App\Tests\Support\McpStdioClient;
use App\Tests\Support\TestDatabase;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Mcp\Application\Connections;
use Composer\InstalledVersions;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class StdioWorkflowTest extends KernelTestCase
{
    public static function setUpBeforeClass(): void
    {
        parent::setUpBeforeClass();
        $warm = new \Symfony\Component\Process\Process([PHP_BINARY, 'bin/console', 'cache:clear', '--env=test', '--no-debug', '--no-ansi'], dirname(__DIR__, 2), ['APP_ENV' => 'test', 'APP_DEBUG' => '0']);
        $warm->setTimeout(30);
        $warm->mustRun();
    }

    public function testRealClientCanDiscoverReadComposeEditAndShareWithoutPublishingAndRevocationTakesEffect(): void
    {
        self::bootKernel();
        $em = self::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($em);
        $user = self::getContainer()->get(ManageUsers::class)->create('stdio@mcp.test', 'test-password-123', 'editor', 'Local editor', 'stdio-editor');
        $connection = self::getContainer()->get(Connections::class)->create($user->id, 'Desktop client', ['read', 'draft', 'preview'], 7, 'https://cms.example.test/site');
        $client = new McpStdioClient($connection['token'], $em->getConnection());
        try {
            self::assertSame(['name' => 'CMS89', 'version' => InstalledVersions::getPrettyVersion('cms89/cms')], array_intersect_key($client->server['serverInfo'], ['name' => 0, 'version' => 0]));
            $list = $client->request('tools/list')['result']['tools'];
            $names = array_column($list, 'name');
            $schemas = array_column($list, 'inputSchema', 'name');
            self::assertSame(['type', 'title', 'document'], $schemas['create_draft']['required']);
            self::assertArrayNotHasKey('required', $schemas['search_content']);
            self::assertContains('create_draft', $names);
            self::assertNotContains('publish', $names);
            self::assertNotContains('delete_content', $names);
            $guide = $client->request('resources/read', ['uri' => 'cms://editor-guide']);
            self::assertStringContainsString('expectedVersion', $guide['result']['contents'][0]['text']);
            $context = McpStdioClient::data($client->tool('get_editor_context'));
            self::assertSame(1, $context['documentVersion']);
            $resource = $client->request('resources/read', ['uri' => 'cms://editor-context']);
            self::assertArrayHasKey('contents', $resource['result']);
            $doc = ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'section', 'attrs' => ['tone' => 'subtle'], 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Created through the real MCP protocol.']]]]]]];
            $valid = McpStdioClient::data($client->tool('validate_document', ['document' => $doc]));
            self::assertSame('doc', $valid['document']['type']);
            $args = ['requestId' => 'stdio-create', 'type' => 'page', 'title' => 'A composed draft', 'slug' => 'stdio-composed', 'document' => $doc];
            $created = McpStdioClient::data($client->tool('create_draft', $args));
            self::assertSame('draft', $created['status']);
            self::assertSame('https://cms.example.test/site/admin/editor/pages/'.$created['id'], $created['editUrl']);
            $quick = McpStdioClient::data($client->tool('create_draft', ['type' => 'post', 'title' => 'A quick note', 'document' => ['content' => $doc['content']]]));
            self::assertSame('a-quick-note', $quick['slug']);
            self::assertSame($created, McpStdioClient::data($client->tool('create_draft', $args)));
            $read = McpStdioClient::data($client->tool('get_content', ['type' => 'page', 'id' => $created['id']]));
            $updated = McpStdioClient::data($client->tool('update_draft', ['requestId' => 'stdio-edit', 'type' => 'page', 'id' => $created['id'], 'expectedVersion' => $read['version'], 'changes' => ['title' => 'Revised through MCP']]));
            self::assertGreaterThan($read['version'], $updated['version']);
            $conflict = $client->tool('update_draft', ['requestId' => 'stdio-stale', 'type' => 'page', 'id' => $created['id'], 'expectedVersion' => $read['version'], 'changes' => ['title' => 'Stale change']]);
            self::assertTrue($conflict['result']['isError'] ?? false, json_encode($conflict, JSON_THROW_ON_ERROR));
            $share = McpStdioClient::data($client->tool('share_draft_preview', ['requestId' => 'stdio-preview', 'type' => 'page', 'id' => $created['id'], 'expectedVersion' => $updated['version']]));
            self::assertStringStartsWith('https://cms.example.test/site/preview/', $share['preview']['url']);
            $search = McpStdioClient::data($client->tool('search_content', ['type' => 'page', 'query' => 'Revised']));
            self::assertSame(1, $search['total']);
            $em->clear();
            $p = self::getContainer()->get(PageEditor::class)->get($created['id']);
            self::assertSame('draft', $p->status);
            self::getContainer()->get(Connections::class)->revoke($user->id, $connection['connection']->id);
            $denied = $client->tool('get_content', ['type' => 'page', 'id' => $created['id']]);
            self::assertTrue($denied['result']['isError']);
        } finally {
            $client->close();
        }
    }

    public function testAClientWithoutAConnectionTokenCannotStartTheServer(): void
    {
        $process = new \Symfony\Component\Process\Process([PHP_BINARY, 'bin/console', 'mcp:server', 'cms', '--env=test', '--no-debug', '--no-ansi'], dirname(__DIR__, 2), ['CMS_MCP_TOKEN' => '', 'APP_ENV' => 'test', 'APP_DEBUG' => '0']);
        $process->setTimeout(10);
        $process->run();
        self::assertNotSame(0, $process->getExitCode());
        self::assertStringContainsString('Set CMS_MCP_TOKEN', $process->getOutput().$process->getErrorOutput());
    }
}
