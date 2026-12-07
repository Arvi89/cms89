<?php

declare(strict_types=1);

namespace App\Tests\Content\Infrastructure;

use Cms89\Cms\Content\UI\Twig\DocumentGalleries;
use Cms89\Cms\Media\Contracts\GalleryContents;
use Cms89\Cms\Media\Contracts\GalleryLibrary;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class DocumentGalleriesTest extends KernelTestCase
{
    public function testPublicRenderingResolvesCurrentSharedContentWithoutAdministrationMetadata(): void
    {
        $id = str_repeat('a', 32);
        $library = $this->createMock(GalleryLibrary::class);
        $library->expects(self::once())->method('resolve')->with($id)->willReturn(new GalleryContents(
            [['src' => '/media/images/'.str_repeat('b', 64).'.png', 'alt' => 'Current image', 'caption' => 'A shared caption']],
            'slideshow', 2, false,
        ));
        $library->expects(self::never())->method('find');
        $view = (new DocumentGalleries($library))->resolve([...$this->snapshot(), 'galleryId' => $id]);
        self::assertSame('/media/images/'.str_repeat('b', 64).'.png', $view['images'][0]['src']);
        self::assertSame('slideshow', $view['layout']);
        self::assertSame(2, $view['columns']);
        self::assertFalse($view['lightbox']);
        self::assertSame($id, $view['galleryId']);
        self::assertSame(['images', 'layout', 'columns', 'lightbox', 'galleryId'], array_keys($view));
    }

    public function testLocalGalleriesAndMissingSharedGalleriesKeepTheirSnapshot(): void
    {
        $library = $this->createMock(GalleryLibrary::class);
        $library->expects(self::once())->method('resolve')->with(str_repeat('a', 32))->willReturn(null);
        $view = new DocumentGalleries($library);
        self::assertSame($this->snapshot(), $view->resolve($this->snapshot()));
        $snapshot = [...$this->snapshot(), 'galleryId' => str_repeat('a', 32)];
        self::assertSame($snapshot, $view->resolve($snapshot));
    }

    private function snapshot(): array
    {
        return ['images' => [['src' => '/media/images/'.str_repeat('c', 64).'.png', 'alt' => '', 'caption' => '']], 'layout' => 'grid', 'columns' => 3, 'lightbox' => true];
    }
}
