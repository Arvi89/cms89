<?php

declare(strict_types=1);

namespace App\Tests\Blog\UI\Presentation;

use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Twig\Environment;

final class ImageSourcesTest extends KernelTestCase
{
    private function sources(array $dimensions): string
    {
        self::bootKernel();
        $twig = self::getContainer()->get(Environment::class);

        return trim($twig->createTemplate("{% import '@blog/blocks/_image_sources.html.twig' as images %}{{ images.srcset(image) }}")->render([
            'image' => ['src' => '/media/images/'.str_repeat('a', 64).'.png', ...$dimensions],
        ]));
    }

    public function testVeryTallImagesAdvertiseTheirActualBoundedWidthsWithoutDuplicateCandidates(): void
    {
        $sources = $this->sources(['naturalWidth' => 1000, 'naturalHeight' => 10000]);
        self::assertStringContainsString('/sizes/320 320w', $sources);
        self::assertStringContainsString('/sizes/640 410w', $sources);
        self::assertStringNotContainsString('/sizes/1280', $sources);
        self::assertStringNotContainsString('640w', $sources);
    }

    public function testSmallImagesKeepOneCandidateWithoutUpscaling(): void
    {
        $sources = $this->sources(['naturalWidth' => 100, 'naturalHeight' => 80]);
        self::assertStringEndsWith('/sizes/320 100w', $sources);
        self::assertStringNotContainsString(',', $sources);
    }

    public function testUnknownDimensionsUseTheOrdinarySrcFallback(): void
    {
        self::assertSame('', $this->sources([]));
        $twig = self::getContainer()->get(Environment::class);
        $header = $twig->render('@blog/public/_featured_image.html.twig', [
            'featured_image' => ['src' => '/media/images/'.str_repeat('a', 64).'.png', 'alt' => 'An image', 'caption' => ''],
        ]);
        self::assertStringNotContainsString('srcset=', $header);
        self::assertStringContainsString('/sizes/1280', $header);
    }

    public function testTypicalImagesPublishProgressivelyLargerResponsiveCandidates(): void
    {
        $sources = $this->sources(['naturalWidth' => 1200, 'naturalHeight' => 800]);
        self::assertStringContainsString('/sizes/320 320w', $sources);
        self::assertStringContainsString('/sizes/640 640w', $sources);
        self::assertStringContainsString('/sizes/1280 1200w', $sources);
    }
}
