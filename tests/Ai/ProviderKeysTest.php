<?php

declare(strict_types=1);

namespace App\Tests\Ai;

use Cms89\Cms\Ai\Infrastructure\Security\VaultProviderKeys;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\FlockStore;

final class ProviderKeysTest extends KernelTestCase
{
    private string $directory;
    private VaultProviderKeys $keys;

    protected function setUp(): void
    {
        $this->directory = sys_get_temp_dir().'/cms89-ai-vault-'.bin2hex(random_bytes(8));
        $this->keys = new VaultProviderKeys($this->directory, new LockFactory(new FlockStore()));
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->directory);
        parent::tearDown();
    }

    public function testKeysPersistEncryptedSeparatelyPerProviderAndCanBeReplacedOrRemoved(): void
    {
        self::assertFalse($this->keys->has('openai'));
        self::assertNull($this->keys->get('openai'));
        $key = 'sk-test-private-provider-key-123456';
        $other = 'anthropic-test-private-key-654321';
        $this->keys->set('openai', $key);
        $this->keys->set('anthropic', $other);
        self::assertTrue($this->keys->has('openai'));
        self::assertSame(0700, fileperms($this->directory) & 0777);
        foreach (glob($this->directory.'/*.private.php') as $file) {
            self::assertSame(0600, fileperms($file) & 0777);
        }
        $reloaded = new VaultProviderKeys($this->directory, new LockFactory(new FlockStore()));
        self::assertSame($key, $reloaded->get('openai'));
        self::assertSame($other, $reloaded->get('anthropic'));
        foreach (glob($this->directory.'/*.php') as $file) {
            self::assertStringNotContainsString($key, file_get_contents($file));
            self::assertStringNotContainsString($other, file_get_contents($file));
        }
        $this->keys->set('openai', 'replacement-test-key-12345');
        self::assertSame('replacement-test-key-12345', $reloaded->get('openai'));
        $this->keys->remove('openai');
        self::assertFalse($this->keys->has('openai'));
        self::assertNull($reloaded->get('openai'));
        self::assertSame($other, $reloaded->get('anthropic'));
    }

    public function testInvalidReplacementLeavesTheOriginalKeyIntact(): void
    {
        $this->keys->set('mistral', 'existing-test-key-123456');
        try {
            $this->keys->set('mistral', "bad-key\nheader-injection");
            self::fail('Keys containing line breaks must be rejected.');
        } catch (UserFacingError) {
        }
        self::assertSame('existing-test-key-123456', $this->keys->get('mistral'));
    }
}
