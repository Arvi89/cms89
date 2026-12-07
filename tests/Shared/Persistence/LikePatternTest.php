<?php

declare(strict_types=1);

namespace App\Tests\Shared\Persistence;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Shared\Persistence\LikePattern;
use PHPUnit\Framework\TestCase;

final class LikePatternTest extends TestCase
{
    public function testWildcardsInUserTextMatchOnlyThemselves(): void
    {
        $db = TestDatabase::isolatedSqlite(':memory:');
        $db->executeStatement('CREATE TABLE notes (body TEXT)');
        foreach (['100% sure', '100 percent sure', 'snake_case', 'snakeXcase', 'wow!', 'wow'] as $body) {
            $db->insert('notes', ['body' => $body]);
        }
        $matches = static fn (string $text): array => $db->fetchFirstColumn(
            "SELECT body FROM notes WHERE body LIKE :pattern ESCAPE '!' ORDER BY body",
            ['pattern' => LikePattern::contains($text)],
        );

        self::assertSame(['100% sure'], $matches('0%'));
        self::assertSame(['snake_case'], $matches('e_c'));
        self::assertSame(['wow!'], $matches('w!'));
        self::assertSame(['wow', 'wow!'], $matches('wo'));
    }
}
