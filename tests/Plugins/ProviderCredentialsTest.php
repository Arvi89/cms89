<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\AiModeration\Infrastructure\Security\VaultProviderCredentials;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\FlockStore;

final class ProviderCredentialsTest extends KernelTestCase
{
    private string $directory;
    private VaultProviderCredentials $credentials;

    protected function setUp(): void
    {
        $this->directory = sys_get_temp_dir().'/cms89-ai-vault-'.bin2hex(random_bytes(8));
        $this->credentials = new VaultProviderCredentials($this->directory, new LockFactory(new FlockStore()));
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->directory);
        parent::tearDown();
    }

    public function testKeysPersistEncryptedSeparatelyPerProviderAndCanBeReplacedOrRemoved(): void
    {
        self::assertFalse($this->credentials->has('openai'));
        self::assertNull($this->credentials->get('openai'));
        $key = 'sk-test-private-provider-key-123456';
        $other = 'anthropic-test-private-key-654321';
        $this->credentials->set('openai', $key);
        $this->credentials->set('anthropic', $other);
        self::assertTrue($this->credentials->has('openai'));
        self::assertSame(0700, fileperms($this->directory) & 0777);
        foreach (glob($this->directory.'/*.private.php') as $file) {
            self::assertSame(0600, fileperms($file) & 0777);
        }
        $reloaded = new VaultProviderCredentials($this->directory, new LockFactory(new FlockStore()));
        self::assertSame($key, $reloaded->get('openai'));
        self::assertSame($other, $reloaded->get('anthropic'));
        foreach (glob($this->directory.'/*.php') as $file) {
            self::assertStringNotContainsString($key, file_get_contents($file));
            self::assertStringNotContainsString($other, file_get_contents($file));
        }
        $this->credentials->set('openai', 'replacement-test-key-12345');
        self::assertSame('replacement-test-key-12345', $reloaded->get('openai'));
        $this->credentials->remove('openai');
        self::assertFalse($this->credentials->has('openai'));
        self::assertNull($reloaded->get('openai'));
        self::assertSame($other, $reloaded->get('anthropic'));
    }

    public function testInvalidReplacementLeavesTheOriginalKeyIntact(): void
    {
        $this->credentials->set('mistral', 'existing-test-key-123456');
        try {
            $this->credentials->set('mistral', "bad-key\nheader-injection");
            self::fail('Keys containing line breaks must be rejected.');
        } catch (UserFacingError) {
        }
        self::assertSame('existing-test-key-123456', $this->credentials->get('mistral'));
    }
}
