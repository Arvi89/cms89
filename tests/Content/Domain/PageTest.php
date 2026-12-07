<?php

declare(strict_types=1);

namespace App\Tests\Content\Domain;

use Cms89\Cms\Content\Domain\Document;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageStatus;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class PageTest extends TestCase
{
    public function testPublicationLifecycleAndIdempotentPublishing(): void
    {
        $page = new Page('About', 'about', 'Hello');
        self::assertSame(PageStatus::Draft, $page->getStatus());
        self::assertNull($page->getPublishedAt());
        $page->publish();
        $publishedAt = $page->getPublishedAt();
        self::assertSame(PageStatus::Published, $page->getStatus());
        self::assertNotNull($publishedAt);
        $page->publish();
        self::assertSame($publishedAt, $page->getPublishedAt());
        $page->unpublish();
        self::assertSame(PageStatus::Draft, $page->getStatus());
        self::assertNull($page->getPublishedAt());
    }

    #[DataProvider('invalidPages')]
    public function testInvalidContentIsRejected(string $title, string $slug, string $content): void
    {
        $this->expectException(UserFacingError::class);
        new Page($title, $slug, $content);
    }

    public static function invalidPages(): iterable
    {
        yield 'blank title' => [' ', 'about', 'Hello'];
        yield 'long title' => [str_repeat('a', 201), 'about', 'Hello'];
        yield 'blank slug' => ['About', '', 'Hello'];
        yield 'invalid slug' => ['About', 'About/Us', 'Hello'];
        yield 'consecutive hyphens' => ['About', 'about--us', 'Hello'];
        yield 'reserved admin' => ['About', 'admin', 'Hello'];
        yield 'reserved login' => ['About', 'login', 'Hello'];
        yield 'reserved logout' => ['About', 'logout', 'Hello'];
        yield 'blank content' => ['About', 'about', ' '];
    }

    public function testInvalidRevisionDoesNotChangePublishedPage(): void
    {
        $page = new Page('About', 'about', 'Original');
        $page->publish();
        try {
            $page->revise('Changed', 'login', 'Changed');
            self::fail('Reserved slug should have failed.');
        } catch (UserFacingError) {
            self::assertSame('About', $page->getTitle());
            self::assertSame('about', $page->getSlug());
            self::assertSame('Original', $page->getContent());
        }
    }

    public function testAnImageOnlyPageCanPublishAndKeepsItsCaptionAsPlainText(): void
    {
        $document = Document::fromArray(['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'image', 'attrs' => [
                'src' => '/media/images/'.str_repeat('a', 64).'.png',
                'caption' => 'A quiet landscape', 'alt' => 'Green hills',
            ]],
        ]]);
        $page = new Page('A picture', 'a-picture', '', document: $document);
        $page->publish();
        self::assertSame('A quiet landscape', $page->getPublishedDocument()->toPlainText());
        self::assertSame('full', $page->getPublishedDocument()->toArray()['content'][0]['attrs']['size']);
    }

    public function testDraftEditsCannotChangePublishedContentOrUrl(): void
    {
        $page = new Page('Original', 'original', 'Published text');
        $page->publish();
        $page->revise('New title', 'new-url', 'Private changes');
        self::assertSame('Original', $page->getPublishedTitle());
        self::assertSame('original', $page->getPublishedSlug());
        self::assertSame('Published text', $page->getPublishedContent());
        self::assertTrue($page->hasUnpublishedChanges());
        $page->publish();
        self::assertSame('new-url', $page->getPublishedSlug());
        self::assertSame('Private changes', $page->getPublishedContent());
        self::assertFalse($page->hasUnpublishedChanges());
    }

    public function testEmptyDraftCanBeSavedButCannotBePublished(): void
    {
        $page = new Page('Draft', 'draft', '', document: Document::fromPlainText(''));
        self::assertSame('', $page->getContent());
        $this->expectException(UserFacingError::class);
        $page->publish();
    }
}
