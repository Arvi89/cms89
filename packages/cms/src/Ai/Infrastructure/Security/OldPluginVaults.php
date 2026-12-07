<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Infrastructure\Security;

use Cms89\Cms\Ai\Application\OldProviderKeys;
use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Symfony\Bundle\FrameworkBundle\Secrets\SodiumVault;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/** Where AI comment moderation and, before it, editorial review kept provider keys. */
#[AsAlias(OldProviderKeys::class)]
final readonly class OldPluginVaults implements OldProviderKeys
{
    /** Vault folder => [plugin name, secret name for a provider]. Moderation came later, so it wins. */
    private const array VAULTS = [
        'ai-moderation' => ['AI comment moderation', 'AI_MODERATION_%s_KEY'],
        'editorial-review' => ['editorial review', '%s_KEY'],
    ];

    public function __construct(
        #[Autowire('%kernel.project_dir%/var/plugin-secrets/%kernel.environment%')] private string $root,
    ) {
    }

    public function find(string $provider): ?array
    {
        foreach (self::VAULTS as $folder => [$plugin, $name]) {
            $key = $this->vault($folder)?->reveal(sprintf($name, strtoupper($provider)));
            if (is_string($key) && '' !== $key) {
                return ['key' => $key, 'from' => $plugin];
            }
        }

        return null;
    }

    public function forget(): void
    {
        foreach (self::VAULTS as $folder => [, $name]) {
            $vault = $this->vault($folder);
            foreach (array_keys(AiConfiguration::PROVIDERS) as $provider) {
                if (null !== $vault && $vault->remove(sprintf($name, strtoupper($provider)))) {
                    // Each removal rewrites the vault's list, and the next one must not read a cached copy.
                    $this->invalidate($folder);
                }
            }
        }
    }

    /** SodiumVault stores executable PHP files, which opcache may keep serving after a change. */
    private function invalidate(string $folder): void
    {
        if (function_exists('opcache_invalidate')) {
            foreach (glob($this->root.'/'.$folder.'/*.php') ?: [] as $file) {
                opcache_invalidate($file, true);
            }
        }
    }

    private function vault(string $folder): ?SodiumVault
    {
        return is_dir($this->root.'/'.$folder) ? new SodiumVault($this->root.'/'.$folder) : null;
    }
}
