<?php

declare(strict_types=1);

namespace Cms89\Cms\Shared\Http;

use Symfony\Component\Asset\VersionStrategy\VersionStrategyInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\Cache\CacheInterface;

/**
 * Versions files under public/ by their content, so a deploy changes the URL of every edited
 * stylesheet or script and nothing has to be bumped by hand. Hashes are cached by path, size
 * and modification time.
 */
final class ContentHashVersionStrategy implements VersionStrategyInterface
{
    /** @var array<string, string> */
    private array $versions = [];

    public function __construct(
        #[Autowire('%kernel.project_dir%/public')] private readonly string $publicDirectory,
        #[Autowire(service: 'cache.system')] private readonly CacheInterface $cache,
    ) {
    }

    public function getVersion(string $path): string
    {
        $path = ltrim($path, '/');
        if (isset($this->versions[$path])) {
            return $this->versions[$path];
        }
        $file = $this->publicDirectory.'/'.$path;
        if (str_contains($path, '..') || !is_file($file)) {
            return $this->versions[$path] = '';
        }
        $key = 'asset_version.'.hash('xxh128', $path.'|'.filesize($file).'|'.filemtime($file));

        return $this->versions[$path] = $this->cache->get($key, static fn (): string => substr(hash_file('xxh128', $file), 0, 12));
    }

    public function applyVersion(string $path): string
    {
        $version = $this->getVersion($path);

        return '' === $version ? $path : $path.'?v='.$version;
    }
}
