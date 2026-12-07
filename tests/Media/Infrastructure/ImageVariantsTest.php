<?php

declare(strict_types=1);

namespace App\Tests\Media\Infrastructure;

use Cms89\Cms\Media\Contracts\MediaFile;
use Cms89\Cms\Media\Infrastructure\Storage\GdImageVariants;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\FlockStore;

final class ImageVariantsTest extends KernelTestCase
{
    private string $directory;
    private GdImageVariants $variants;

    protected function setUp(): void
    {
        self::bootKernel();
        $this->directory = sys_get_temp_dir().'/cms89-variants-'.bin2hex(random_bytes(8));
        $filesystem = new Filesystem();
        $filesystem->mkdir($this->directory);
        $this->variants = new GdImageVariants($filesystem, new LockFactory(new FlockStore($this->directory)), $this->directory.'/cache');
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->directory);
        parent::tearDown();
    }

    public function testResizingPreservesAlphaOriginalAndCachedOutput(): void
    {
        $image = imagecreatetruecolor(640, 400);
        imagealphablending($image, false);
        imagesavealpha($image, true);
        imagefill($image, 0, 0, imagecolorallocatealpha($image, 0, 0, 0, 127));
        imagefilledrectangle($image, 200, 100, 440, 300, imagecolorallocatealpha($image, 210, 40, 20, 0));
        $path = $this->directory.'/source.png';
        imagepng($image, $path);
        imagedestroy($image);
        $sourceHash = hash_file('sha256', $path);
        $source = new MediaFile(str_repeat('a', 64).'.png', $path, 'image/png', 640, 400);
        $variant = $this->variants->get($source, 320);
        self::assertSame([320, 200, 'image/webp'], [$variant->width, $variant->height, $variant->mimeType]);
        $result = imagecreatefromwebp($variant->path);
        self::assertSame(127, imagecolorsforindex($result, imagecolorat($result, 0, 0))['alpha']);
        self::assertSame(0, imagecolorsforindex($result, imagecolorat($result, 160, 100))['alpha']);
        imagedestroy($result);
        self::assertSame($sourceHash, hash_file('sha256', $path));
        touch($variant->path, time() - 100);
        clearstatcache(true, $variant->path);
        $cachedTime = filemtime($variant->path);
        $cached = $this->variants->get($source, 320);
        clearstatcache(true, $variant->path);
        self::assertSame($variant->path, $cached->path);
        self::assertSame($cachedTime, filemtime($cached->path));
    }

    public function testSmallImagesAreNotUpscaledAndTallImagesStayBounded(): void
    {
        $small = imagecreatetruecolor(40, 20);
        $smallPath = $this->directory.'/small.png';
        imagepng($small, $smallPath);
        imagedestroy($small);
        $variant = $this->variants->get(new MediaFile(str_repeat('b', 64).'.png', $smallPath, 'image/png', 40, 20), 1280);
        self::assertSame([40, 20], [$variant->width, $variant->height]);
        $tall = imagecreatetruecolor(10, 10000);
        $tallPath = $this->directory.'/tall.png';
        imagepng($tall, $tallPath);
        imagedestroy($tall);
        $variant = $this->variants->get(new MediaFile(str_repeat('c', 64).'.png', $tallPath, 'image/png', 10, 10000), 640);
        self::assertLessThanOrEqual(4096, $variant->height);
        self::assertLessThanOrEqual(10, $variant->width);
    }

    #[DataProvider('orientations')]
    public function testJpegOrientationIsAppliedBeforeReturningTheVariant(int $orientation, array $corners): void
    {
        $image = imagecreatetruecolor(120, 80);
        $colors = [
            imagecolorallocate($image, 230, 15, 15),
            imagecolorallocate($image, 15, 210, 15),
            imagecolorallocate($image, 15, 15, 230),
            imagecolorallocate($image, 230, 210, 15),
        ];
        imagefilledrectangle($image, 0, 0, 59, 39, $colors[0]);
        imagefilledrectangle($image, 60, 0, 119, 39, $colors[1]);
        imagefilledrectangle($image, 0, 40, 59, 79, $colors[2]);
        imagefilledrectangle($image, 60, 40, 119, 79, $colors[3]);
        $path = $this->directory.'/oriented.jpg';
        imagejpeg($image, $path, 95);
        imagedestroy($image);
        // Minimal valid EXIF TIFF IFD with the Orientation tag.
        $exif = "Exif\0\0II\x2a\x00\x08\x00\x00\x00".pack('v', 1).pack('vvV', 0x0112, 3, 1).pack('v', $orientation)."\0\0".pack('V', 0);
        $jpeg = file_get_contents($path);
        file_put_contents($path, substr($jpeg, 0, 2)."\xff\xe1".pack('n', strlen($exif) + 2).$exif.substr($jpeg, 2));
        self::assertSame($orientation, (int) exif_read_data($path)['Orientation']);
        $variant = $this->variants->get(new MediaFile(str_repeat('d', 64).'.jpg', $path, 'image/jpeg', 120, 80), 320);
        $turned = in_array($orientation, [5, 6, 7, 8], true);
        self::assertSame($turned ? [80, 120] : [120, 80], [$variant->width, $variant->height]);
        $result = imagecreatefromwebp($variant->path);
        $positions = [[5, 5], [$variant->width - 6, 5], [5, $variant->height - 6], [$variant->width - 6, $variant->height - 6]];
        $rgb = [[230, 15, 15], [15, 210, 15], [15, 15, 230], [230, 210, 15]];
        foreach ($positions as $index => [$x, $y]) {
            $pixel = imagecolorsforindex($result, imagecolorat($result, $x, $y));
            $wanted = $rgb[$corners[$index]];
            foreach (['red', 'green', 'blue'] as $component => $channel) {
                self::assertEqualsWithDelta($wanted[$component], $pixel[$channel], 35);
            }
        }
        imagedestroy($result);
    }

    public static function orientations(): iterable
    {
        yield [1, [0, 1, 2, 3]];
        yield [2, [1, 0, 3, 2]];
        yield [3, [3, 2, 1, 0]];
        yield [4, [2, 3, 0, 1]];
        yield [5, [0, 2, 1, 3]];
        yield [6, [2, 0, 3, 1]];
        yield [7, [3, 1, 2, 0]];
        yield [8, [1, 3, 0, 2]];
    }

    public function testForgettingAnItemRemovesEveryGeneratedSizeAndOnlyThatItem(): void
    {
        $image = imagecreatetruecolor(1600, 900);
        $path = $this->directory.'/source.png';
        imagepng($image, $path);
        imagedestroy($image);
        $source = new MediaFile(str_repeat('a', 64).'.png', $path, 'image/png', 1600, 900);
        $other = new MediaFile(str_repeat('b', 64).'.png', $path, 'image/png', 1600, 900);
        $sizes = array_map(fn (int $width): string => $this->variants->get($source, $width)->path, GdImageVariants::WIDTHS);
        $kept = $this->variants->get($other, 320)->path;
        $this->variants->forget($source->id);
        foreach ($sizes as $size) {
            self::assertFileDoesNotExist($size);
        }
        self::assertFileExists($kept);
        self::assertFileExists($path, 'The original belongs to the media storage, not the variant cache.');
        $this->variants->forget('../'.str_repeat('b', 64).'.png');
        self::assertFileExists($kept);
    }

    public function testUnsupportedWidthsCannotCreateArbitraryVariants(): void
    {
        $this->expectException(UserFacingError::class);
        $this->variants->get(new MediaFile(str_repeat('a', 64).'.png', '/unused', 'image/png', 1, 1), 999);
    }
}
