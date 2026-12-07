<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Packages;

use Cms89\Cms\Themes\Application\ThemeDeveloperTools;
use Cms89\Cms\Themes\Application\ThemeTemplateValidator;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(ThemeDeveloperTools::class)]
final readonly class DirectoryThemeDeveloperTools implements ThemeDeveloperTools
{
    public function __construct(
        private ThemeManifest $manifests,
        private ThemeTemplateValidator $validator,
        private Filesystem $files,
        private LockFactory $locks,
    ) {
    }

    public function validateDirectory(string $directory): Theme
    {
        $directory = realpath($directory);
        if (false === $directory || !is_dir($directory)) {
            throw new ThemeInvalid('Choose an existing theme directory.');
        }
        $theme = $this->manifests->read($directory, false);
        $this->validator->validate($theme);

        return $theme;
    }

    public function pack(string $directory, string $destination): Theme
    {
        $theme = $this->validateDirectory($directory);
        $entries = ThemeFiles::list($theme->directory);
        if ('' === trim($destination) || str_contains($destination, "\0") || !str_ends_with(strtolower($destination), '.zip')) {
            throw new ThemeInvalid('Choose an output filename ending in .zip.');
        }
        $destination = Path::makeAbsolute($destination, getcwd() ?: '.');
        if (Path::isBasePath($theme->directory, $destination)) {
            throw new ThemeInvalid('Write the ZIP outside the source theme directory.');
        }
        $lock = $this->locks->createLock('cms89.theme.pack.'.hash('sha256', $destination), 30);
        if (!$lock->acquire()) {
            throw new ThemeInvalid('Another process is writing this ZIP. Try again shortly.');
        }
        $temporary = null;
        $zip = new \ZipArchive();
        $opened = false;
        try {
            if (file_exists($destination) || is_link($destination)) {
                throw new ThemeInvalid('The output file already exists. Choose a new filename.');
            }
            $this->files->mkdir(dirname($destination));
            $parent = realpath(dirname($destination));
            if (false === $parent || Path::isBasePath($theme->directory, $parent)) {
                throw new ThemeInvalid('Write the ZIP outside the source theme directory.');
            }
            $destination = $parent.'/'.basename($destination);
            if (file_exists($destination) || is_link($destination)) {
                throw new ThemeInvalid('The output file already exists. Choose a new filename.');
            }
            $temporary = tempnam($parent, '.cms89-theme-');
            if (false === $temporary) {
                throw new ThemeInvalid('A temporary ZIP could not be created.');
            }
            if (true !== $zip->open($temporary, \ZipArchive::CREATE | \ZipArchive::OVERWRITE)) {
                throw new ThemeInvalid('The output ZIP could not be created.');
            }
            $opened = true;
            foreach ($entries as $entry) {
                if (!$zip->addFile($theme->directory.'/'.$entry, $entry)) {
                    throw new ThemeInvalid('A theme file could not be added to the ZIP.');
                }
            }
            if (!$zip->close()) {
                throw new ThemeInvalid('The ZIP could not be completed.');
            }
            $opened = false;
            $zip = new \ZipArchive();
            // Keep the generated package within the same compression rules as
            // uploaded ZIPs, without rejecting repetitive but valid source CSS.
            if (true !== $zip->open($temporary, \ZipArchive::CHECKCONS)) {
                throw new ThemeInvalid('The generated ZIP could not be verified.');
            }
            $opened = true;
            $hash = hash_init('sha256');
            foreach ($entries as $index => $entry) {
                $stat = $zip->statIndex($index);
                if (false === $stat) {
                    throw new ThemeInvalid('The generated ZIP has an invalid file index.');
                }
                $stream = $zip->getStreamIndex($index);
                if (false === $stream) {
                    throw new ThemeInvalid('The generated ZIP contains an unreadable file.');
                }
                $fileHash = hash_init('sha256');
                try {
                    hash_update_stream($fileHash, $stream);
                } finally {
                    fclose($stream);
                }
                hash_update($hash, $entry."\0".hash_final($fileHash)."\0");
                if ($stat['size'] > 65536 && $stat['size'] > max(1, $stat['comp_size']) * 200
                    && !$zip->setCompressionIndex($index, \ZipArchive::CM_STORE)) {
                    throw new ThemeInvalid('The theme ZIP compression could not be finalized.');
                }
            }
            if (substr(hash_final($hash), 0, 24) !== $theme->fingerprint) {
                throw new ThemeInvalid('Theme files changed while packing. Save your files and try again.');
            }
            if (!$zip->close()) {
                throw new ThemeInvalid('The ZIP could not be finalized.');
            }
            $opened = false;
            if (filesize($temporary) > ThemeFiles::MAX_ZIP_BYTES) {
                throw new ThemeInvalid('The packed ZIP exceeds the 5 MB upload limit.');
            }
            $this->files->rename($temporary, $destination);

            return $theme;
        } catch (ThemeInvalid $error) {
            throw $error;
        } catch (\Throwable $error) {
            throw new ThemeInvalid('The theme ZIP could not be written. Check the output directory and permissions.', previous: $error);
        } finally {
            if ($opened) {
                $zip->close();
            }
            if (null !== $temporary && false !== $temporary) {
                $this->files->remove($temporary);
            }
            $lock->release();
        }
    }
}
