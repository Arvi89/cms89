<?php

declare(strict_types=1);

namespace App\Tests\Search\Application;

use Cms89\Cms\Search\Application\RegisteredSiteSearch;
use Cms89\Cms\Search\Contracts\SearchBatch;
use Cms89\Cms\Search\Contracts\SearchItem;
use Cms89\Cms\Search\Contracts\SearchPage;
use Cms89\Cms\Search\Contracts\SearchProvider;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class RegisteredSiteSearchTest extends KernelTestCase
{
    public function testMixedProvidersMergeByTitleMatchThenDateWithStablePagination(): void
    {
        $pages = $posts = [];
        for ($i = 1; $i <= 16; ++$i) {
            $date = sprintf('2026-01-%02d 12:00:00', $i);
            $pages[] = $this->item('page', $i, $date, (int) (0 === $i % 3));
            $posts[] = $this->item('post', $i, $date, (int) (0 === $i % 4));
        }
        $search = new RegisteredSiteSearch([new TestSearchProvider('post', $posts), new TestSearchProvider('page', $pages)]);
        self::assertSame(['page' => 'Pages', 'post' => 'Blog posts'], $search->types());
        $items = [];
        foreach ([1, 2, 3, 4] as $page) {
            $results = $search->search('  hello   world  ', page: $page);
            self::assertSame('hello world', $results->query);
            self::assertSame(32, $results->total);
            self::assertLessThanOrEqual(10, count($results->items));
            $items = [...$items, ...$results->items];
        }
        self::assertCount(32, $items);
        self::assertCount(32, array_unique(array_map(static fn (SearchItem $item): string => $item->type.':'.$item->id, $items)));
        self::assertSame('post', $items[0]->type);
        self::assertSame('16', $items[0]->id);
        self::assertSame(1, $items[0]->score);
        self::assertSame(0, $items[31]->score);
        $reverse = new RegisteredSiteSearch([new TestSearchProvider('page', $pages), new TestSearchProvider('post', $posts)]);
        self::assertEquals($search->search('hello world', page: 2), $reverse->search('hello world', page: 2));
    }

    public function testTypeFilteringQueriesOnlyTheSelectedProviderAndEmptyQueriesDoNoWork(): void
    {
        $pages = new TestSearchProvider('page', [$this->item('page', 1, '2026-01-01')]);
        $posts = new TestSearchProvider('post', [$this->item('post', 2, '2026-01-02')]);
        $search = new RegisteredSiteSearch([$pages, $posts]);
        self::assertSame([], $search->search('   ')->items);
        self::assertSame([], $pages->limits);
        self::assertSame([], $posts->limits);
        self::assertSame('post', $search->search('word', 'post')->items[0]->type);
        self::assertSame([], $pages->limits);
        self::assertSame([10], $posts->limits);
    }

    public function testProviderWindowsStayBoundedEvenAtTheLastSupportedPage(): void
    {
        $provider = new TestSearchProvider('page', [], 50000);
        $search = new RegisteredSiteSearch([$provider]);
        $results = $search->search('word', page: SearchPage::MAX_PAGES);
        self::assertSame(50000, $results->total);
        self::assertSame([10000], $provider->limits);
    }

    #[DataProvider('invalidRequests')]
    public function testInvalidCallerRequestsAreRejected(string $query, string $type, int $page): void
    {
        $this->expectException(\InvalidArgumentException::class);
        (new RegisteredSiteSearch([new TestSearchProvider('page', [])]))->search($query, $type, $page);
    }

    public static function invalidRequests(): iterable
    {
        yield 'unknown type' => ['word', 'unknown', 1];
        yield 'zero page' => ['word', 'all', 0];
        yield 'past bounded window' => ['word', 'all', 1001];
        yield 'oversized query' => [str_repeat('a', 101), 'all', 1];
        yield 'control query' => ["word\nother", 'all', 1];
        yield 'invalid UTF8' => ["\xff", 'all', 1];
    }

    public function testDuplicateProviderTypesCannotOverwriteAnotherModule(): void
    {
        $this->expectException(\LogicException::class);
        new RegisteredSiteSearch([new TestSearchProvider('page', []), new TestSearchProvider('page', [])]);
    }

    private function item(string $type, int $id, string $date, int $score = 0): SearchItem
    {
        return new SearchItem((string) $id, $type, 'Public result', '/'.$type.'/'.$id, 'Public summary', $date, false, $score);
    }
}

final class TestSearchProvider implements SearchProvider
{
    public array $limits = [];

    public function __construct(private string $name, private array $items, private ?int $total = null)
    {
        usort($this->items, static fn (SearchItem $a, SearchItem $b): int => $b->score <=> $a->score ?: strcmp($b->publishedAt, $a->publishedAt) ?: strcmp($b->id, $a->id)
        );
    }

    public function type(): string
    {
        return $this->name;
    }

    public function label(): string
    {
        return 'page' === $this->name ? 'Pages' : 'Blog posts';
    }

    public function search(string $query, int $limit): SearchBatch
    {
        $this->limits[] = $limit;

        return new SearchBatch(array_slice($this->items, 0, $limit), $this->total ?? count($this->items));
    }
}
