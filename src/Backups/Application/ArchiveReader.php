<?php

declare(strict_types=1);

namespace App\Backups\Application;

use Symfony\Component\Filesystem\Filesystem;

final readonly class ArchiveReader
{
    public const MAX_ZIP_BYTES = 268435456;
    public const MAX_EXPANDED_BYTES = 1073741824;

    public function __construct(private Filesystem $files)
    {
    }

    /** Calls the reader only after every file and checksum has been validated. */
    public function read(string $path, callable $reader): mixed
    {
        if (!is_file($path) || is_link($path) || filesize($path) > self::MAX_ZIP_BYTES) {
            throw new \DomainException('Choose a CMS89 ZIP archive below 256 MB.');
        }
        $zip = new \ZipArchive();
        if (true !== $zip->open($path, \ZipArchive::CHECKCONS)) {
            throw new \DomainException('This is not a readable ZIP archive.');
        }
        $staging = sys_get_temp_dir().'/cms89-restore-'.bin2hex(random_bytes(16));
        $this->files->mkdir($staging, 0o700);
        $paths = [];
        $total = 0;
        $names = [];
        try {
            if ($zip->numFiles < 2 || $zip->numFiles > 20000) {
                throw new \DomainException('The archive has an unsupported number of files.');
            }
            for ($i = 0; $i < $zip->numFiles; ++$i) {
                $stat = $zip->statIndex($i);
                if (false === $stat) {
                    throw new \DomainException('The archive index is invalid.');
                }
                $name = $stat['name'];
                if (strlen($name) > 240 || !preg_match('~^[a-zA-Z0-9_-]+(?:/[a-zA-Z0-9_.-]+)*(?:\.[a-zA-Z0-9]+)?$~D', $name) || str_contains($name, '..') || str_contains($name, '//') || isset($names[strtolower($name)])) {
                    throw new \DomainException('The archive contains an unsafe or duplicate path.');
                }
                $names[strtolower($name)] = true;
                $zip->getExternalAttributesIndex($i, $system, $attributes);
                $type = ($attributes >> 16) & 0o170000;
                if (!in_array($type, [0, 0o100000], true) || \ZipArchive::EM_NONE !== $stat['encryption_method']) {
                    throw new \DomainException('Archive entries must be regular, unencrypted files.');
                }
                $limit = in_array($name, ['content.json', 'manifest.json'], true) ? 52428800 : 10000000;
                if ($stat['size'] > $limit || ($total += $stat['size']) > self::MAX_EXPANDED_BYTES || $stat['size'] > 65536 && $stat['size'] > max(1, $stat['comp_size']) * 250) {
                    throw new \DomainException('The archive exceeds its expanded size or compression limits.');
                }
                $stream = $zip->getStreamIndex($i);
                if (false === $stream) {
                    throw new \DomainException('An archive file could not be read.');
                }
                try {
                    $bytes = stream_get_contents($stream, $limit + 1);
                } finally {
                    fclose($stream);
                }
                if (false === $bytes || strlen($bytes) !== $stat['size']) {
                    throw new \DomainException('An archive file is incomplete.');
                }
                $this->files->dumpFile($staging.'/'.$name, $bytes);
                chmod($staging.'/'.$name, 0o600);
                $paths[$name] = $staging.'/'.$name;
            }
            if (!isset($paths['manifest.json'],$paths['content.json'])) {
                throw new \DomainException('This ZIP is not a CMS89 content archive.');
            }
            try {
                $manifest = json_decode(file_get_contents($paths['manifest.json']), true, 64, JSON_THROW_ON_ERROR);
                $data = json_decode(file_get_contents($paths['content.json']), true, 128, JSON_THROW_ON_ERROR);
            } catch (\JsonException $error) {
                throw new \DomainException('The archive contains invalid JSON.', previous: $error);
            }
            if (!is_array($manifest) || ($manifest['format'] ?? null) !== 'cms89-content' || ($manifest['version'] ?? null) !== 1 || !is_array($manifest['files'] ?? null) || !is_array($data)) {
                throw new \DomainException('This archive format is not supported.');
            }
            if (!is_string($manifest['createdAt'] ?? null) || !preg_match('/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/D', $manifest['createdAt'])) {
                throw new \DomainException('The archive creation date is invalid.');
            }
            unset($paths['manifest.json']);
            $actual = array_keys($paths);
            sort($actual);
            $expected = array_keys($manifest['files']);
            sort($expected);
            if ($actual !== $expected) {
                throw new \DomainException('The archive inventory is incomplete.');
            }
            foreach ($paths as $name => $file) {
                if (!is_string($manifest['files'][$name]) || !hash_equals($manifest['files'][$name], hash_file('sha256', $file))) {
                    throw new \DomainException('An archive checksum does not match. The file may be damaged.');
                }
            }
            unset($paths['content.json']);

            return $reader($manifest, $data, $paths);
        } finally {
            $zip->close();
            $this->files->remove($staging);
        }
    }
}
