<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Infrastructure\Security;

use Cms89\Cms\Plugins\Contracts\PluginSecrets;
use Symfony\Bundle\FrameworkBundle\Secrets\SodiumVault;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(PluginSecrets::class)]
final readonly class VaultPluginSecrets implements PluginSecrets
{
    public function __construct(
        #[Autowire('%kernel.project_dir%/var/plugin-secrets/%kernel.environment%')] private string $root,
        private LockFactory $locks,
    ) {
    }

    public function has(string $pluginId, string $name): bool
    {
        $vault = new SodiumVault($this->directory($pluginId, $name));

        return array_key_exists($name, $vault->list());
    }

    public function get(string $pluginId, string $name): ?string
    {
        $vault = new SodiumVault($this->directory($pluginId, $name));

        $value = $vault->reveal($name);
        if (null === $value && array_key_exists($name, $vault->list())) {
            throw new \RuntimeException('The stored plugin credential could not be decrypted.');
        }

        return $value;
    }

    public function set(string $pluginId, string $name, #[\SensitiveParameter] ?string $value): void
    {
        $directory = $this->directory($pluginId, $name);
        // SodiumVault rewrites the shared secret list when any key changes.
        $lock = $this->locks->createLock($pluginId.'.credentials', 30);
        if (!$lock->acquire(true)) {
            throw new \RuntimeException('The plugin credentials are busy. Try again.');
        }
        try {
            $vault = new SodiumVault($directory);
            if (null === $value) {
                if (array_key_exists($name, $vault->list()) && !$vault->remove($name)) {
                    throw new \RuntimeException('The stored plugin credential could not be removed.');
                }
            } else {
                $files = new Filesystem();
                $files->mkdir($directory, 0700);
                $files->chmod($directory, 0700);
                $vault->generateKeys();
                $files->chmod($directory.'/'.$pluginId.'.decrypt.private.php', 0600);
                $vault->seal($name, $value);
            }
            if (function_exists('opcache_invalidate')) {
                foreach (glob($directory.'/*.php') ?: [] as $file) {
                    opcache_invalidate($file, true);
                }
            }
        } finally {
            $lock->release();
        }
    }

    private function directory(string $pluginId, string $name): string
    {
        if (strlen($pluginId) > 80 || !preg_match('/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/D', $pluginId)
            || !preg_match('/^[A-Z][A-Z0-9_]{0,79}$/D', $name)) {
            throw new \InvalidArgumentException('Invalid plugin ID or secret name.');
        }

        return $this->root.'/'.$pluginId;
    }
}
