<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\Cms\Plugins\Infrastructure\Security\VaultPluginSecrets;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\FlockStore;

final class PluginSecretsTest extends KernelTestCase
{
    public function testProviderKeysAreEncryptedScopedAndImmediatelyReplaceable(): void
    {
        $root = sys_get_temp_dir().'/cms89-plugin-secrets-'.bin2hex(random_bytes(8));
        $secrets = new VaultPluginSecrets($root, new LockFactory(new FlockStore()));
        try {
            $secrets->set('editorial-review', 'OPENAI_KEY', 'private-editorial-key');
            $secrets->set('other-plugin', 'OPENAI_KEY', 'private-other-key');
            self::assertTrue($secrets->has('editorial-review', 'OPENAI_KEY'));
            self::assertSame('private-editorial-key', $secrets->get('editorial-review', 'OPENAI_KEY'));
            foreach (glob($root.'/editorial-review/*.php') as $file) {
                self::assertStringNotContainsString('private-editorial-key', file_get_contents($file));
            }
            self::assertSame(0700, fileperms($root.'/editorial-review') & 0777);
            self::assertSame(0600, fileperms($root.'/editorial-review/editorial-review.decrypt.private.php') & 0777);
            $secrets->set('editorial-review', 'OPENAI_KEY', 'replacement-editorial-key');
            self::assertSame('replacement-editorial-key', $secrets->get('editorial-review', 'OPENAI_KEY'));
            $secrets->set('editorial-review', 'OPENAI_KEY', null);
            self::assertFalse($secrets->has('editorial-review', 'OPENAI_KEY'));
            self::assertNull($secrets->get('editorial-review', 'OPENAI_KEY'));
            self::assertSame('private-other-key', $secrets->get('other-plugin', 'OPENAI_KEY'));
        } finally {
            (new Filesystem())->remove($root);
        }
    }
}
