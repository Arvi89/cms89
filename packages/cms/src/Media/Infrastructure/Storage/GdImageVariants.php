<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Infrastructure\Storage;

use Cms89\Cms\Media\Contracts\ImageVariants;
use Cms89\Cms\Media\Contracts\MediaFile;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(ImageVariants::class)]
final readonly class GdImageVariants implements ImageVariants
{
    public function __construct(
        private Filesystem $filesystem,
        private LockFactory $locks,
        #[Autowire('%kernel.project_dir%/var/image_variants_%kernel.environment%')]
        private string $directory,
    ) {
    }

    public function get(MediaFile $source, int $width): MediaFile
    {
        if (!in_array($width, self::WIDTHS, true) || !preg_match('/^[a-f0-9]{64}\.(jpg|png|webp)$/D', $source->id)) {
            throw new UserFacingError('Choose an available image size.');
        }
        $key = 'v1-'.hash('sha256', $source->id).'-'.$width;
        $path = $this->directory.'/'.$key.'.webp';
        if (null !== $cached = $this->cached($source->id, $path)) {
            return $cached;
        }
        $lock = $this->locks->createLock('media-variant-'.$key, 30);
        if (!$lock->acquire(true)) {
            throw new \RuntimeException('The image preview could not be prepared.');
        }
        try {
            if (null !== $cached = $this->cached($source->id, $path)) {
                return $cached;
            }
            $this->generate($source, $width, $path);

            return $this->cached($source->id, $path) ?? throw new \RuntimeException('The image preview could not be prepared.');
        } finally {
            $lock->release();
        }
    }

    public function forget(string $id): void
    {
        if (!preg_match('/^[a-f0-9]{64}\.(jpg|png|webp)$/D', $id)) {
            return;
        }
        $this->filesystem->remove(array_map(fn (int $width): string => $this->directory.'/v1-'.hash('sha256', $id).'-'.$width.'.webp', self::WIDTHS));
    }

    /** @phpstan-impure */
    private function cached(string $id, string $path): ?MediaFile
    {
        $size = is_file($path) ? @getimagesize($path) : false;
        if (false === $size || 'image/webp' !== $size['mime']) {
            return null;
        }

        return new MediaFile($id, $path, 'image/webp', $size[0], $size[1]);
    }

    private function generate(MediaFile $source, int $width, string $path): void
    {
        $size = @getimagesize($source->path);
        if (false === $size || $size[0] * $size[1] > 20000000 || filesize($source->path) > 2000000) {
            throw new UserFacingError('The source image is unavailable.');
        }
        $image = match ($size['mime']) {
            'image/jpeg' => @imagecreatefromjpeg($source->path),
            'image/png' => @imagecreatefrompng($source->path),
            'image/webp' => @imagecreatefromwebp($source->path),
            default => false,
        };
        if (false === $image) {
            throw new UserFacingError('The source image is unavailable.');
        }
        $output = null;
        try {
            $exif = 'image/jpeg' === $size['mime'] ? @exif_read_data($source->path, 'IFD0') : false;
            $orientation = (int) ($exif['Orientation'] ?? 1);
            $turned = in_array($orientation, [5, 6, 7, 8], true);
            $orientedWidth = $turned ? imagesy($image) : imagesx($image);
            $orientedHeight = $turned ? imagesx($image) : imagesy($image);
            $scale = min(1, $width / $orientedWidth, 4096 / $orientedHeight);
            $outputWidth = max(1, (int) round(imagesx($image) * $scale));
            $outputHeight = max(1, (int) round(imagesy($image) * $scale));
            $output = imagecreatetruecolor($outputWidth, $outputHeight);
            if (false === $output) {
                throw new \RuntimeException('The image preview could not be prepared.');
            }
            imagealphablending($output, false);
            imagesavealpha($output, true);
            imagefill($output, 0, 0, imagecolorallocatealpha($output, 0, 0, 0, 127));
            imagecopyresampled($output, $image, 0, 0, 0, 0, $outputWidth, $outputHeight, imagesx($image), imagesy($image));
            // Resize before orientation so a large original is never cloned at full size.
            imagedestroy($image);
            $image = null;
            $output = $this->orient($output, $orientation);
            ob_start();
            try {
                if (!imagewebp($output, null, 80)) {
                    throw new \RuntimeException('The image preview could not be encoded.');
                }
                $bytes = ob_get_contents();
                if (false === $bytes || '' === $bytes) {
                    throw new \RuntimeException('The image preview could not be encoded.');
                }
            } finally {
                ob_end_clean();
            }
            $this->filesystem->dumpFile($path, $bytes);
        } finally {
            if ($image instanceof \GdImage) {
                imagedestroy($image);
            }
            if ($output instanceof \GdImage) {
                imagedestroy($output);
            }
        }
    }

    private function orient(\GdImage $image, int $orientation): \GdImage
    {
        if (in_array($orientation, [2, 5, 7], true)) {
            imageflip($image, IMG_FLIP_HORIZONTAL);
        } elseif (4 === $orientation) {
            imageflip($image, IMG_FLIP_VERTICAL);
        }
        $angle = match ($orientation) {
            3 => 180,
            5, 8 => 90,
            6, 7 => -90,
            default => 0,
        };
        if (0 === $angle) {
            return $image;
        }
        $rotated = imagerotate($image, $angle, 0);
        if (false === $rotated) {
            throw new \RuntimeException('The image orientation could not be prepared.');
        }
        imagedestroy($image);

        return $rotated;
    }
}
