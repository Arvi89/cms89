<?php

declare(strict_types=1);

namespace App\Tests\Content\Application;

use Cms89\Cms\Content\Domain\Document;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class GalleryDocumentTest extends KernelTestCase
{
    public function testGalleryRoundTripAndMediaProjectionKeepImageOrderAndCaptionText(): void
    {
        $first = str_repeat('a', 64).'.png';
        $second = str_repeat('b', 64).'.jpg';
        $attrs = ['images' => [
            ['src' => '/media/images/'.$first, 'alt' => 'A garden', 'caption' => 'First picture'],
            ['src' => '/media/images/'.$second, 'alt' => 'A beach', 'caption' => ''],
            ['src' => '/media/images/'.$first, 'alt' => '', 'caption' => 'Another placement'],
        ], 'layout' => 'slideshow', 'columns' => 2, 'lightbox' => true];
        $document = Document::fromArray($this->document($attrs));
        self::assertSame($attrs, $document->toArray()['content'][0]['attrs']);
        self::assertSame([$first, $second], $document->mediaIds());
        self::assertStringContainsString('First picture', $document->toPlainText());
        self::assertStringContainsString('A beach', $document->toPlainText());
        self::assertStringContainsString('Another placement', $document->toPlainText());
    }

    public function testSharedReferencesKeepTheImageSnapshotSeparateFromUsageProjection(): void
    {
        $id = str_repeat('c', 32);
        $attrs = [...$this->attrs(), 'galleryId' => $id];
        $document = Document::fromArray($this->document($attrs));
        self::assertSame($attrs, $document->toArray()['content'][0]['attrs']);
        self::assertSame([str_repeat('a', 64).'.png'], $document->mediaIds());
        self::assertSame(['gallery:'.$id], $document->mediaReferenceIds());
        self::assertSame([str_repeat('a', 64).'.png'], Document::fromArray($this->document($this->attrs()))->mediaReferenceIds());
        self::assertSame($this->attrs(), Document::fromArray($this->document([...$this->attrs(), 'galleryId' => null]))->toArray()['content'][0]['attrs']);
    }

    #[DataProvider('invalidGalleries')]
    public function testGalleryRejectsInvalidImagesAndOptions(array $changes): void
    {
        $this->expectException(UserFacingError::class);
        Document::fromArray($this->document([...$this->attrs(), ...$changes]));
    }

    public static function invalidGalleries(): iterable
    {
        yield 'invalid shared identity' => [['galleryId' => '../gallery']];
        yield 'wrong shared identity type' => [['galleryId' => 12]];
        yield 'empty' => [['images' => []]];
        yield 'too many' => [['images' => array_fill(0, 21, ['src' => '/media/images/'.str_repeat('a', 64).'.png'])]];
        yield 'unsafe source' => [['images' => [['src' => 'https://evil.test/picture.png']]]];
        yield 'pdf source' => [['images' => [['src' => '/media/files/'.str_repeat('a', 64).'.pdf']]]];
        yield 'wrong images shape' => [['images' => ['picture' => ['src' => '/media/images/'.str_repeat('a', 64).'.png']]]];
        yield 'caption too long' => [['images' => [['src' => '/media/images/'.str_repeat('a', 64).'.png', 'caption' => str_repeat('x', 1001)]]]];
        yield 'layout' => [['layout' => 'autoplay']];
        yield 'columns' => [['columns' => 5]];
        yield 'lightbox type' => [['lightbox' => 'yes']];
    }

    private function attrs(): array
    {
        return ['images' => [['src' => '/media/images/'.str_repeat('a', 64).'.png', 'alt' => '', 'caption' => '']], 'layout' => 'grid', 'columns' => 3, 'lightbox' => true];
    }

    private function document(array $attrs): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'gallery', 'attrs' => $attrs]]];
    }
}
