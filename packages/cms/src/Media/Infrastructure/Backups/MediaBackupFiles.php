<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Infrastructure\Backups;

use Cms89\Cms\Backups\Contracts\BackupFiles;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[\Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag('app.backup_files')]
final readonly class MediaBackupFiles implements BackupFiles
{
    public function __construct(
        #[Autowire('%kernel.project_dir%/var/images_%kernel.environment%')] private string $imageDirectory,
        #[Autowire('%kernel.project_dir%/var/files_%kernel.environment%')] private string $fileDirectory)
    {
    }

    public function prefix(): string
    {
        return 'media/';
    }

    private function inventory(array $tables): array
    {
        $items = [];
        foreach ($tables['media_assets'] as $asset) {
            $key = $asset['blob_key'];
            if (null === $key) {
                continue;
            }
            if (!preg_match('/^[a-f0-9]{64}\.(jpg|png|webp|pdf)$/D', $key)) {
                throw new UserFacingError('The archive has an invalid media filename.');
            }
            $items['media/'.$key] = str_ends_with($key, '.pdf') ? $this->fileDirectory.'/'.$key : $this->imageDirectory.'/'.$key;
        }

        return $items;
    }

    public function export(array $tables): array
    {
        $items = $this->inventory($tables);
        foreach ($items as $path) {
            if (!is_file($path) || is_link($path)) {
                throw new UserFacingError('A media original is missing. Repair the library before exporting.');
            }
        }

        return $items;
    }

    public function targets(array $files, array $tables): array
    {
        $targets = $this->inventory($tables);
        $names = array_keys($files);
        sort($names);
        $expected = array_keys($targets);
        sort($expected);
        if ($names !== $expected) {
            throw new UserFacingError('The archive is missing media originals or contains unexpected files.');
        }
        foreach ($files as $name => $path) {
            $extension = pathinfo($name, PATHINFO_EXTENSION);
            $hash = pathinfo($name, PATHINFO_FILENAME);
            if (!hash_equals($hash, hash_file('sha256', $path))) {
                throw new UserFacingError('A media filename does not match its content.');
            }
            if ('pdf' === $extension) {
                $bytes = filesize($path);
                $head = file_get_contents($path, false, null, 0, 8);
                $tail = file_get_contents($path, false, null, max(0, $bytes - 1024));
                if ($bytes > 10000000 || !str_starts_with($head, '%PDF-') || !str_contains($tail, '%%EOF') || 'application/pdf' !== (new \finfo(FILEINFO_MIME_TYPE))->file($path)) {
                    throw new UserFacingError('The archive contains an invalid PDF.');
                }
            } else {
                $size = @getimagesize($path);
                $mime = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'][$extension];
                if (false === $size || $size['mime'] !== $mime || filesize($path) > 2000000 || $size[0] * $size[1] > 20000000) {
                    throw new UserFacingError('The archive contains an invalid image.');
                }
            }
        }

        return $targets;
    }
}
