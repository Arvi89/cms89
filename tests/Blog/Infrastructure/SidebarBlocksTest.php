<?php

declare(strict_types=1);

namespace App\Tests\Blog\Infrastructure;

use Cms89\Cms\Blog\Application\BlogDiscovery;
use Cms89\Cms\Blog\Contracts\DiscoveredPost;
use Cms89\Cms\Blog\Contracts\PublishedCategory;
use Cms89\Cms\Blog\Infrastructure\Sidebar\CategoriesBlockRenderer;
use Cms89\Cms\Blog\Infrastructure\Sidebar\CategoriesBlockType;
use Cms89\Cms\Blog\Infrastructure\Sidebar\RecentPostsBlockRenderer;
use Cms89\Cms\Blog\Infrastructure\Sidebar\RecentPostsBlockType;
use Cms89\Cms\Blog\Infrastructure\Sidebar\SearchBlockRenderer;
use Cms89\Cms\Blog\Infrastructure\Sidebar\SearchBlockType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Application\RegisteredSidebarBlockTypes;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Twig\Environment;

final class SidebarBlocksTest extends KernelTestCase
{
    public function testModuleTypesAreRegisteredWithTheirOwnEditableFields(): void
    {
        self::bootKernel();
        $types = self::getContainer()->get(RegisteredSidebarBlockTypes::class);
        foreach (['blog.recentPosts', 'blog.search', 'blog.categories', 'content.custom'] as $name) {
            $type = $types->get($name);
            self::assertSame($name, $type->name());
            self::assertSame($type->normalize($type->defaults()), $type->normalize([]));
        }
        self::assertSame('number', $types->get('blog.recentPosts')->fields()['count']['type']);
        self::assertSame('boolean', $types->get('blog.categories')->fields()['showCounts']['type']);
        self::assertSame('document', $types->get('content.custom')->fields()['document']['type']);
        self::assertSame(['title' => '', 'count' => 10], $types->get('blog.recentPosts')->normalize(['title' => ' ', 'count' => 10]));
    }

    public function testBlogBlocksRejectInvalidConfigurationAtTheModuleBoundary(): void
    {
        foreach ([
            [new RecentPostsBlockType(), ['count' => '5']],
            [new RecentPostsBlockType(), ['count' => 0]],
            [new RecentPostsBlockType(), ['count' => 11]],
            [new RecentPostsBlockType(), ['title' => str_repeat('x', 81)]],
            [new CategoriesBlockType(), ['showCounts' => 'yes']],
            [new CategoriesBlockType(), ['title' => "Heading\0"]],
            [new SearchBlockType(), ['placeholder' => str_repeat('x', 81)]],
            [new SearchBlockType(), ['unknown' => 'value']],
        ] as [$type, $settings]) {
            try {
                $type->normalize($settings);
                self::fail('Invalid sidebar settings must be rejected.');
            } catch (UserFacingError $error) {
                self::assertNotSame('', $error->getMessage());
            }
        }
    }

    public function testTrustedModuleRenderersPresentEscapedLinksCountsAndSearchControls(): void
    {
        self::bootKernel();
        $discovery = $this->createMock(BlogDiscovery::class);
        $discovery->expects(self::once())->method('recent')->with(3)->willReturn([
            new DiscoveredPost(str_repeat('a', 32), 'A <story>', 'a-story', 'A summary', '2026-01-02 00:00:00', false),
        ]);
        $discovery->expects(self::once())->method('categories')->willReturn([
            new PublishedCategory(str_repeat('b', 32), 'News <today>', 'news', 2),
        ]);
        $twig = self::getContainer()->get(Environment::class);
        $recent = (new RecentPostsBlockRenderer($discovery))->present(['title' => '<Latest>', 'count' => 3], []);
        $html = $twig->render($recent->template, $recent->parameters);
        self::assertStringContainsString('&lt;Latest&gt;', $html);
        self::assertStringContainsString('href="/blog/a-story">A &lt;story&gt;</a>', $html);
        self::assertStringNotContainsString('<time', $html);
        $categories = (new CategoriesBlockRenderer($discovery))->present(['title' => '', 'showCounts' => true], []);
        $html = $twig->render($categories->template, $categories->parameters);
        self::assertStringContainsString('href="/blog/category/news"', $html);
        self::assertStringContainsString('News &lt;today&gt;', $html);
        self::assertStringContainsString('aria-label="2 posts"', $html);
        self::assertStringNotContainsString('<h3', $html);
        $search = (new SearchBlockRenderer())->present(['title' => 'Search', 'placeholder' => '<Find stories>'], []);
        $html = $twig->render($search->template, $search->parameters);
        self::assertStringContainsString('method="get" action="/blog/search/results"', $html);
        self::assertStringContainsString('name="q" maxlength="100"', $html);
        self::assertStringContainsString('placeholder="&lt;Find stories&gt;"', $html);
    }
}
