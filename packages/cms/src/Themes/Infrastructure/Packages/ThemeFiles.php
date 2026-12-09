<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Packages;

use Cms89\Cms\Themes\Contracts\ThemeInvalid;

final class ThemeFiles
{
    public const MAX_FILES = 100;
    public const MAX_FILE_BYTES = 2097152;
    public const MAX_TOTAL_BYTES = 16777216;
    public const MAX_ZIP_BYTES = 5242880;

    public static function validPath(string $path): bool
    {
        return strlen($path) <= 180
            && !str_contains($path, '..')
            && 1 === preg_match('~^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$~D', $path)
            && !array_any(explode('/', $path), static fn (string $part): bool => str_ends_with($part, '.'));
    }

    public static function assertAllowed(string $path, string $content): void
    {
        if (!self::validPath($path) || strlen($content) > self::MAX_FILE_BYTES) {
            throw new ThemeInvalid('The theme contains an invalid path or an oversized file.');
        }
        if ('theme.json' === $path || in_array(strtolower($path), ['readme.md', 'readme.txt', 'license.md', 'license.txt'], true)
            || (str_starts_with($path, 'templates/') || str_starts_with($path, 'parts/')) && str_ends_with($path, '.html.twig')
            || str_starts_with($path, 'assets/') && str_ends_with(strtolower($path), '.css')
            || str_starts_with($path, 'translations/') && str_ends_with($path, '.json')) {
            if (str_contains($content, "\0") || !mb_check_encoding($content, 'UTF-8')) {
                throw new ThemeInvalid('Theme text files must contain valid UTF-8 text.');
            }

            return;
        }
        $extension = strtolower(pathinfo($path, PATHINFO_EXTENSION));
        if ((str_starts_with($path, 'assets/') || in_array($path, ['screenshot.png', 'screenshot.jpg', 'screenshot.webp'], true))
            && in_array($extension, ['png', 'jpg', 'jpeg', 'webp', 'avif'], true)) {
            $image = @getimagesizefromstring($content);
            $expected = ['png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'webp' => 'image/webp', 'avif' => 'image/avif'][$extension];
            if (false === $image || $image['mime'] !== $expected || $image[0] > 10000 || $image[1] > 10000) {
                throw new ThemeInvalid('The theme contains an invalid or oversized image.');
            }

            return;
        }
        if (str_starts_with($path, 'assets/') && 'woff2' === $extension && str_starts_with($content, 'wOF2')) {
            return;
        }

        throw new ThemeInvalid('Unsupported theme file '.$path.'. Use Twig templates, CSS, JSON translations, raster images and WOFF2 fonts.');
    }

    /** @return list<string> */
    public static function list(string $directory): array
    {
        if (!is_dir($directory) || is_link($directory)) {
            throw new ThemeInvalid('The theme directory is unavailable.');
        }
        $files = [];
        $total = 0;
        $seen = [];
        $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($directory, \FilesystemIterator::SKIP_DOTS));
        foreach ($iterator as $entry) {
            if ($entry->isLink()) {
                throw new ThemeInvalid('Theme packages cannot contain symbolic links or special files.');
            }
            if ($entry->isDir()) {
                continue;
            }
            if (!$entry->isFile()) {
                throw new ThemeInvalid('Theme packages cannot contain special files.');
            }
            $path = str_replace(DIRECTORY_SEPARATOR, '/', substr($entry->getPathname(), strlen(rtrim($directory, '/\\')) + 1));
            if (count($files) >= self::MAX_FILES || ($total += $entry->getSize()) > self::MAX_TOTAL_BYTES) {
                throw new ThemeInvalid('The theme package exceeds the file or expanded-size limit.');
            }
            if (isset($seen[strtolower($path)])) {
                throw new ThemeInvalid('Theme paths must be unique regardless of letter case.');
            }
            $seen[strtolower($path)] = true;
            $content = file_get_contents($entry->getPathname());
            if (false === $content) {
                throw new ThemeInvalid('A theme file could not be read.');
            }
            self::assertAllowed($path, $content);
            $files[] = $path;
        }
        sort($files);

        return $files;
    }
}
