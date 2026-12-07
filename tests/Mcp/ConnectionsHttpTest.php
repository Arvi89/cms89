<?php

declare(strict_types=1);

namespace App\Tests\Mcp;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Mcp\Application\Connections;
use Cms89\Cms\Mcp\UI\ClientSetup;
use Cms89\Cms\Shared\Error\UserFacingError;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class ConnectionsHttpTest extends WebTestCase
{
    public function testConnectionCredentialIsShownOnceAndOwnedConnectionsCanBeRevokedWithCsrf(): void
    {
        $browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        (self::getContainer()->get(CreateAdministrator::class))('admin@mcp.test', 'test-password-123');
        $browser->request('GET', '/admin/connections');
        self::assertResponseRedirects('http://localhost/login');
        $browser->request('GET', '/login');
        $browser->submitForm('Sign in', ['_username' => 'admin@mcp.test', '_password' => 'test-password-123']);
        $browser->request('GET', '/admin/connections');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('[aria-current="page"][href="/admin/connections"]');
        $browser->enableProfiler();
        $browser->submitForm('Create connection', ['connection[name]' => 'Local assistant', 'connection[permissions]' => 'preview', 'connection[days]' => '7']);
        self::assertResponseStatusCodeSame(201);
        self::assertNull($browser->getProfile(), 'One-time credentials must not be kept in a profiler snapshot.');
        self::assertTrue($browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        $token = $browser->getCrawler()->filter('[data-mcp-token]')->attr('value');
        self::assertMatchesRegularExpression('/^cms89_mcp_[a-f0-9]{64}$/D', $token);
        $connection = self::getContainer()->get(Connections::class)->authenticate($token);
        self::assertSame(['read', 'draft', 'preview'], $connection->scopes);
        $setup = $browser->getCrawler();
        self::assertSame(['claude-desktop', 'claude-code', 'cursor', 'vscode', 'other'], $setup->filter('[data-mcp-client]')->each(static fn ($client): string => $client->attr('data-mcp-client')));
        self::assertCount(1, $setup->filter('[data-mcp-client="claude-desktop"][open]'));
        self::assertStringContainsString('"CMS_MCP_TOKEN": "'.$token.'"', $setup->filter('#mcp-configuration-claude-desktop')->text());
        self::assertStringContainsString('claude mcp add --transport stdio --scope user --env CMS_MCP_TOKEN='.$token.' cms89 -- ', $setup->filter('#mcp-configuration-claude-code')->text());
        self::assertStringContainsString('mcp:server cms --env=test --no-debug', $setup->filter('#mcp-configuration-claude-code')->text());
        self::assertSame('stdio', json_decode($setup->filter('#mcp-configuration-vscode')->text(), true, flags: JSON_THROW_ON_ERROR)['servers']['cms89']['type']);
        self::assertSelectorExists('a[href="https://github.com/getcms89/cms89/blob/main/docs/mcp.md"]');
        $browser->request('GET', '/admin/connections');
        self::assertSelectorNotExists('[data-mcp-token]');
        self::assertStringNotContainsString($token, $browser->getResponse()->getContent());
        self::assertSelectorTextContains('#mcp-configuration-other', ClientSetup::PLACEHOLDER);
        self::assertSelectorNotExists('[data-mcp-client][open]');
        $browser->request('POST', '/admin/connections/'.$connection->id.'/revoke', ['_token' => 'bad']);
        self::assertResponseStatusCodeSame(403);
        $browser->request('GET', '/admin/connections');
        $browser->submitForm('Revoke Local assistant');
        self::assertResponseStatusCodeSame(303);
        $browser->followRedirect();
        self::assertSelectorTextContains('[aria-label="Your AI connections"]', 'Revoked');
        $this->expectException(UserFacingError::class);
        self::getContainer()->get(Connections::class)->authenticate($token);
    }

    public function testVisitorsCannotCreateConnectionsAndOneEditorCannotRevokeAnothersConnection(): void
    {
        $browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $users = self::getContainer()->get(ManageUsers::class);
        $first = $users->create('first@mcp.test', 'test-password-123', 'editor');
        $second = $users->create('second@mcp.test', 'test-password-123', 'editor');
        $reader = $users->create('reader@mcp.test', 'test-password-123', 'user');
        $connections = self::getContainer()->get(Connections::class);
        $c = $connections->create($first->id, 'Private assistant', ['read']);
        try {
            $connections->revoke($second->id, $c['connection']->id);
            self::fail('Other owners cannot revoke.');
        } catch (UserFacingError $e) {
            self::assertStringContainsString('unavailable', $e->getMessage());
        }
        $browser->request('GET', '/login');
        $browser->submitForm('Sign in', ['_username' => $reader->email, '_password' => 'test-password-123']);
        $browser->request('GET', '/admin/connections');
        self::assertResponseStatusCodeSame(403);
        $browser->request('GET', '/mcp');
        self::assertResponseStatusCodeSame(404);
        self::assertNotNull($connections->authenticate($c['token']));
    }

    public function testAccountChangesAreClearlyShownAsInvalidatedConnections(): void
    {
        $browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $users = self::getContainer()->get(ManageUsers::class);
        $owner = $users->create('changed@mcp.test', 'test-password-123', 'editor', 'Editor', 'original-editor');
        $admin = $users->create('manager@mcp.test', 'test-password-123', 'admin');
        self::getContainer()->get(Connections::class)->create($owner->id, 'Older connection', ['read']);
        $users->update($owner->id, $owner->email, 'editor', true, null, $admin->email, $owner->version, username: 'renamed-editor');
        $browser->request('GET', '/login');
        $browser->submitForm('Sign in', ['_username' => $owner->email, '_password' => 'test-password-123']);
        $browser->request('GET', '/admin/connections');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('[aria-label="Your AI connections"]', 'Account changed');
    }
}
