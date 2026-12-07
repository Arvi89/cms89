<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\Captcha\Infrastructure\Security\VaultCaptchaSecret;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\FlockStore;

final class CaptchaCredentialsTest extends KernelTestCase
{
    private string $directory;
    private VaultCaptchaSecret $secrets;

    protected function setUp(): void
    {
        $this->directory = sys_get_temp_dir().'/cms89-captcha-vault-'.bin2hex(random_bytes(8));
        $this->secrets = new VaultCaptchaSecret($this->directory, new LockFactory(new FlockStore()));
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->directory);
        parent::tearDown();
    }

    public function testSecretPersistsEncryptedAndReplacementAndRemovalTakeEffectImmediately(): void
    {
        self::assertNull($this->secrets->get());
        self::assertFalse($this->secrets->has());
        $secret = 'private-turnstile-secret-123456';
        $this->secrets->set($secret);
        self::assertTrue($this->secrets->has());
        self::assertSame(0700, fileperms($this->directory) & 0777);
        foreach (glob($this->directory.'/*.private.php') as $file) {
            self::assertSame(0600, fileperms($file) & 0777);
        }
        $reloaded = new VaultCaptchaSecret($this->directory, new LockFactory(new FlockStore()));
        self::assertSame($secret, $reloaded->get());
        foreach (glob($this->directory.'/*.php') as $file) {
            self::assertStringNotContainsString($secret, file_get_contents($file));
        }
        $this->secrets->set('replacement-turnstile-secret-789');
        self::assertSame('replacement-turnstile-secret-789', $reloaded->get());
        $this->secrets->remove();
        self::assertFalse($reloaded->has());
        self::assertNull($reloaded->get());
    }

    public function testInvalidReplacementKeepsTheExistingSecret(): void
    {
        $this->secrets->set('private-turnstile-secret-123456');
        try {
            $this->secrets->set("invalid\nsecret");
            self::fail('Newlines in secrets must be rejected.');
        } catch (UserFacingError) {
        }
        self::assertSame('private-turnstile-secret-123456', $this->secrets->get());
    }
}
