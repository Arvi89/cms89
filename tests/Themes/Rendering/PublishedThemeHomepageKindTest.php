<?php

declare(strict_types=1);

namespace App\Tests\Themes\Rendering;

use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PublishedPage;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Cms89\Cms\Themes\Infrastructure\Rendering\PublishedThemeHomepageKind;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class PublishedThemeHomepageKindTest extends KernelTestCase
{
    #[DataProvider('publishedHomepages')]
    public function testKindUsesThePublishedHomepageIdentity(?string $routeKey, string $expected): void
    {
        $id = str_repeat('a', 32);
        $site = $this->createStub(SiteNavigation::class);
        $site->method('homepageId')->willReturn($id);
        $pages = $this->createMock(PublishedPages::class);
        $pages->expects(self::once())->method('byId')->with($id)->willReturn(new PublishedPage($id, 'Home', 'home', '', [], new \DateTimeImmutable(), routeKey: $routeKey));

        self::assertSame($expected, (new PublishedThemeHomepageKind($site, $pages))->kind());
    }

    public static function publishedHomepages(): iterable
    {
        yield 'regular page' => [null, 'page'];
        yield 'blog listing' => ['blog.index', 'archive'];
        yield 'another module page' => ['future.product', 'page'];
    }

    public function testAnUnconfiguredHomepageDoesNotReadContent(): void
    {
        $site = $this->createStub(SiteNavigation::class);
        $site->method('homepageId')->willReturn(null);
        $pages = $this->createMock(PublishedPages::class);
        $pages->expects(self::never())->method('byId');

        self::assertNull((new PublishedThemeHomepageKind($site, $pages))->kind());
    }

    public function testAHomepageUnpublishedBetweenLookupsHasNoKind(): void
    {
        $site = $this->createStub(SiteNavigation::class);
        $site->method('homepageId')->willReturn(str_repeat('a', 32));
        $pages = $this->createStub(PublishedPages::class);
        $pages->method('byId')->willThrowException(new PageMissing());

        self::assertNull((new PublishedThemeHomepageKind($site, $pages))->kind());
    }
}
