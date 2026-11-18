<?php

declare(strict_types=1);

namespace App\Backups\Application;

use App\Backups\Contracts\BackupData;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;

final readonly class SiteBackups
{
    private array $providers;

    public function __construct(private BackupData $data, private ArchiveReader $reader, private Filesystem $files, private LockFactory $locks,
        #[AutowireIterator('app.backup_files')] iterable $providers,
        #[Autowire('%kernel.project_dir%/var/backups_%kernel.environment%')] private string $directory)
    {
        $items = [];
        foreach ($providers as $provider) {
            $items[$provider->prefix()] = $provider;
        }
        $this->providers = $items;
    }

    public function directory(): string
    {
        $this->files->mkdir($this->directory, 0o700);

        return $this->directory;
    }

    public function export(): string
    {
        return $this->locked(fn (): string => $this->write());
    }

    private function write(): string
    {
        $tables = $this->data->export();
        $path = $this->directory().'/'.bin2hex(random_bytes(16)).'.zip';
        $zip = new \ZipArchive();
        if (true !== $zip->open($path, \ZipArchive::CREATE | \ZipArchive::EXCL)) {
            throw new \RuntimeException('The backup could not be created.');
        }
        $hashes = [];
        $closed = false;
        try {
            $content = json_encode($tables, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
            $zip->addFromString('content.json', $content);
            $hashes['content.json'] = hash('sha256', $content);
            foreach ($this->providers as $provider) {
                foreach ($provider->export($tables) as $name => $file) {
                    if (!is_file($file) || is_link($file)) {
                        throw new \DomainException('An archive source is missing or unsafe.');
                    }
                    $zip->addFile($file, $name);
                    $hashes[$name] = hash_file('sha256', $file);
                }
            }
            $manifest = ['format' => 'cms89-content', 'version' => 1, 'createdAt' => (new \DateTimeImmutable())->format(DATE_ATOM), 'schema' => $this->data->schema(), 'files' => $hashes];
            $zip->addFromString('manifest.json', json_encode($manifest, JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT));
            if (!$zip->close()) {
                throw new \RuntimeException('The backup could not be completed.');
            }
            $closed = true;
            chmod($path, 0o600);
            // Run the same validation as an upload before offering a download.
            $this->review($path);

            return $path;
        } catch (\Throwable $e) {
            if (!$closed) {
                try {
                    $zip->close();
                } catch (\ValueError) {
                }
            }
            $this->files->remove($path);
            throw $e;
        }
    }

    private function targets(array $manifest, array $tables, array $files): array
    {
        if (($manifest['schema'] ?? null) !== $this->data->schema()) {
            throw new \DomainException('This archive requires a different CMS schema. Use the same CMS version and run its migrations before restoring.');
        }
        $this->data->validate($tables);
        $targets = [];
        $claimed = [];
        foreach ($this->providers as $prefix => $provider) {
            $owned = array_filter($files, static fn (string $name): bool => str_starts_with($name, $prefix), ARRAY_FILTER_USE_KEY);
            $targets = [...$targets, ...$provider->targets($owned, $tables)];
            $claimed = [...$claimed, ...$owned];
        }
        $a = array_keys($targets);
        sort($a);
        $b = array_keys($files);
        sort($b);
        if ($a !== $b || count($claimed) !== count($files)) {
            throw new \DomainException('The archive contains unsupported files.');
        }
        foreach ($targets as $name => $target) {
            if (is_link($target) || file_exists($target) && (!is_file($target) || !hash_equals(hash_file('sha256', $files[$name]), hash_file('sha256', $target)))) {
                throw new \DomainException('An existing media or theme file differs from this archive. Restore to a compatible installation.');
            }
        }

        return $targets;
    }

    public function review(string $path): array
    {
        return $this->reader->read($path, function (array $manifest, array $tables, array $files): array {
            $this->targets($manifest, $tables, $files);

            return ['createdAt' => $manifest['createdAt'] ?? 'Unknown', 'counts' => array_map(count(...), $tables), 'files' => count($files), 'fingerprint' => $this->data->fingerprint()];
        });
    }

    /** Returns a private recovery archive path. Never imports preview links or credentials. */
    public function restore(string $path, string $fingerprint): string
    {
        return $this->locked(fn (): string => $this->reader->read($path, function (array $manifest, array $tables, array $files) use ($fingerprint): string {
            $targets = $this->targets($manifest, $tables, $files);
            if (!hash_equals($fingerprint, $this->data->fingerprint())) {
                throw new \DomainException('The site changed since the review. Review the archive again before restoring.');
            }
            $recovery = $this->write();
            $created = [];
            try {
                foreach ($targets as $name => $target) {
                    if (!file_exists($target)) {
                        $this->files->dumpFile($target, file_get_contents($files[$name]));
                        $created[] = $target;
                    }
                }
                $this->data->restore($tables, $fingerprint);
            } catch (\Throwable $error) {
                $this->files->remove($created);
                throw $error;
            }

            return $recovery;
        }));
    }

    private function locked(callable $action): mixed
    {
        $lock = $this->locks->createLock('cms89.content-backup', 1800);
        if (!$lock->acquire()) {
            throw new \DomainException('Another backup or restore is running. Try again shortly.');
        }
        try {
            return $action();
        } finally {
            $lock->release();
        }
    }
}
