<?php

declare(strict_types=1);

namespace App\Tests\Blog\Application;

use Cms89\Cms\Blog\Application\PostFeedSettings;
use Cms89\Cms\Blog\Infrastructure\Blocks\BlogPostsBlockType;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class PostFeedSettingsTest extends KernelTestCase
{
    public function testDefaultsAndExplicitOptionsAreStableAndRegisteredForBoundedFeeds(): void
    {
        self::bootKernel();
        $type = self::getContainer()->get(BlogPostsBlockType::class);
        self::assertSame('blog.posts', $type->name());
        self::assertSame(10, $type->maxInstances());
        $defaults = $type->normalize([]);
        self::assertSame('grid', $defaults['layout']);
        self::assertSame('theme', $defaults['cardLayout']);
        self::assertSame(3, $defaults['columns']);
        self::assertSame(9, $defaults['pageSize']);
        self::assertTrue($defaults['showImage']);
        self::assertTrue($defaults['showExcerpt']);
        self::assertTrue($defaults['showDate']);
        self::assertTrue($defaults['showPagination']);
        self::assertFalse($defaults['categoryTabs']);
        self::assertSame('', $defaults['allCategoriesLabel']);
        self::assertSame($defaults, $type->normalize($defaults));
        self::assertSame(['layout' => 'list', 'cardLayout' => 'equal', 'columns' => 2, 'pageSize' => 4, 'showImage' => false, 'showExcerpt' => false, 'showDate' => false, 'showPagination' => false, 'categoryTabs' => false, 'allCategoriesLabel' => '', 'categoryId' => null, 'tagId' => null], $type->normalize([
            'layout' => 'list', 'cardLayout' => 'equal', 'columns' => 2, 'pageSize' => 4, 'showImage' => false, 'showExcerpt' => false, 'showDate' => false, 'showPagination' => false,
        ]));
        self::assertSame('All topics', $type->normalize(['categoryTabs' => true, 'allCategoriesLabel' => ' All topics '])['allCategoriesLabel']);
    }

    #[DataProvider('invalidSettings')]
    public function testSettingsCannotSupplyArbitraryQueriesMarkupOrUnboundedCounts(array $settings): void
    {
        $this->expectException(UserFacingError::class);
        PostFeedSettings::normalize($settings);
    }

    public static function invalidSettings(): iterable
    {
        yield [['layout' => 'raw-html']];
        yield [['cardLayout' => 'lead']];
        yield [['cardLayout' => null]];
        yield [['cardLayout' => ['equal']]];
        yield [['columns' => 12]];
        yield [['pageSize' => 0]];
        yield [['pageSize' => 25]];
        yield [['pageSize' => '9']];
        yield [['showImage' => 'false']];
        yield [['showExcerpt' => 1]];
        yield [['showDate' => null]];
        yield [['showPagination' => 'false']];
        yield [['showPagination' => 0]];
        yield [['categoryTabs' => 'true']];
        yield [['allCategoriesLabel' => str_repeat('a', 81)]];
        yield [['categoryId' => 'SELECT 1']];
        yield [['tagId' => false]];
        yield [['template' => '/secrets']];
        yield [['query' => 'SELECT * FROM identity_users']];
    }
}
