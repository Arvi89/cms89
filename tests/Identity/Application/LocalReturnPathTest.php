<?php

declare(strict_types=1);

namespace App\Tests\Identity\Application;

use Cms89\Cms\Identity\Application\LocalReturnPath;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class LocalReturnPathTest extends KernelTestCase
{
    #[DataProvider('unsafePaths')]
    public function testVisitorReturnPathsRejectExternalAndProtectedDestinations(?string $path): void
    {
        self::assertNull(LocalReturnPath::validate($path));
    }

    public static function unsafePaths(): iterable
    {
        yield [null];
        yield [''];
        yield ['https://evil.example/'];
        yield ['//evil.example/blog'];
        yield ['/admin'];
        yield ['/admin/comments'];
        yield ['/login'];
        yield ['/logout'];
        yield ['/blog/../admin/users'];
        yield ['/blog/%2e%2e/admin/users'];
        yield ['/%61dmin/comments'];
        yield ['/%2f%2fevil.example/'];
        yield ["/blog/story\r\nLocation: https://evil.example"];
        yield ['/blog\\admin'];
    }

    public function testPublicPathsPreserveCommentAnchorsAndApplicationMounts(): void
    {
        self::assertSame('/blog/a-story#comments', LocalReturnPath::validate('/blog/a-story#comments'));
        self::assertSame('/cms/blog/a-story#comments', LocalReturnPath::validate('/cms/blog/a-story#comments', '/cms'));
        self::assertNull(LocalReturnPath::validate('/cms/admin/comments', '/cms'));
        self::assertNull(LocalReturnPath::validate('/blog/a-story', '/cms'));
    }
}
