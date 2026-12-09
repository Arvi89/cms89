<?php

declare(strict_types=1);

namespace App\Tests\Blog\UI;

use App\Tests\Support\PublicTemplates;
use Cms89\Cms\Blog\Application\PostFeedSettings;
use Cms89\Cms\Blog\Application\PublishedPost;
use Cms89\Cms\Blog\Application\PublishedPosts;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Twig\Environment;
use Twig\Loader\FilesystemLoader;
use Twig\TwigFunction;

final class PostCardFeedContextTest extends KernelTestCase
{
    #[DataProvider('feedPages')]
    public function testCardsReceiveTheirPagePositionWithoutChangingTheBlockSettings(int $page, string $layout): void
    {
        $settings = PostFeedSettings::normalize([
            'layout' => $layout, 'columns' => 2, 'pageSize' => 2,
            'categoryId' => str_repeat('a', 32), 'tagId' => str_repeat('b', 32),
        ]);
        $archive = new PublishedPosts([$this->post('newest'), $this->post('next')], 4, $page, 2);
        $cards = [];
        $html = $this->renderFeed($archive, $settings, $cards);

        self::assertStringContainsString('data-page="'.$page.'"', $html);
        self::assertStringContainsString('Page '.$page.' of 2', $html);
        self::assertCount(2, $cards);
        foreach ($cards as $index => $card) {
            self::assertSame('post-card', $card['slot']);
            self::assertSame([...$settings, 'page' => $page, 'index' => $index, 'isFirst' => 0 === $index], $card['data']['feed']);
            self::assertSame('/blog/'.($index ? 'next' : 'newest'), $card['data']['post']['url']);
        }
        self::assertArrayNotHasKey('page', $settings);
        self::assertStringContainsString('rel="'.(1 === $page ? 'next' : 'prev').'"', $html);
    }

    public static function feedPages(): iterable
    {
        yield 'first grid page' => [1, 'grid'];
        yield 'second grid page' => [2, 'grid'];
        yield 'list page' => [1, 'list'];
    }

    public function testThemesCanChooseAnImageSizeWhileTheExistingImageSlotStaysCompatible(): void
    {
        $cards = [];
        $image = [
            'src' => '/media/images/cover.jpg', 'alt' => 'A mountain & lake',
            'naturalWidth' => 1800, 'naturalHeight' => 1200,
        ];
        $html = $this->renderFeed(
            new PublishedPosts([$this->post('story', $image)], 1, 1, 9),
            PostFeedSettings::normalize([]),
            $cards,
        );

        self::assertSame([
            'src' => '/media/images/cover.jpg/sizes/1280',
            'srcset' => '/media/images/cover.jpg/sizes/320 320w, /media/images/cover.jpg/sizes/640 640w, /media/images/cover.jpg/sizes/1280 1280w',
            'alt' => 'A mountain & lake', 'width' => 1800, 'height' => 1200,
        ], $cards[0]['data']['post']['image']);
        self::assertStringContainsString('src="/media/images/cover.jpg/sizes/640"', (string) $cards[0]['fragments']['image']);
        self::assertStringContainsString('sizes="(max-width: 520px) calc(100vw - 48px), (max-width: 760px) 45vw, 330px"', $html);
        self::assertStringContainsString('loading="lazy" decoding="async"', $html);
    }

    public function testImagesWithUnknownDimensionsExposeNullableDimensionsAndNoSourceSet(): void
    {
        $cards = [];
        $this->renderFeed(
            new PublishedPosts([$this->post('older-image', ['src' => '/media/images/cover.jpg'])], 1, 1, 9),
            PostFeedSettings::normalize([]),
            $cards,
        );

        self::assertSame([
            'src' => '/media/images/cover.jpg/sizes/1280',
            'srcset' => '', 'alt' => '', 'width' => null, 'height' => null,
        ], $cards[0]['data']['post']['image']);
    }

    public function testHiddenOrMissingImagesHaveNoThemeImageData(): void
    {
        $cards = [];
        $this->renderFeed(
            new PublishedPosts([$this->post('no-image')], 1, 1, 9),
            PostFeedSettings::normalize([]),
            $cards,
        );
        self::assertNull($cards[0]['data']['post']['image']);
        self::assertStringContainsString('blog-card-placeholder', (string) $cards[0]['fragments']['image']);

        $cards = [];
        $this->renderFeed(
            new PublishedPosts([$this->post('hidden-image', ['src' => '/media/images/cover.jpg', 'alt' => 'Cover'])], 1, 1, 9),
            PostFeedSettings::normalize(['showImage' => false]),
            $cards,
        );
        self::assertNull($cards[0]['data']['post']['image']);
        self::assertSame('', trim((string) $cards[0]['fragments']['image']));
    }

    public function testEmptyFeedsStillExposeTheirPageWithoutRenderingCards(): void
    {
        $cards = [];
        $html = $this->renderFeed(new PublishedPosts([], 0, 1, 9), PostFeedSettings::normalize([]), $cards);

        self::assertSame([], $cards);
        self::assertStringContainsString('data-page="1"', $html);
        self::assertStringContainsString('blog-empty', $html);
    }

    private function renderFeed(PublishedPosts $archive, array $settings, array &$cards): string
    {
        $loader = new FilesystemLoader(dirname(__DIR__, 3).'/packages/cms/templates');
        $loader->addPath(dirname(__DIR__, 3).'/packages/cms/templates', 'cms');
        $loader->addPath(dirname(__DIR__, 3).'/packages/cms/src/Blog/UI/Templates', 'blog');
        $twig = new Environment($loader, ['autoescape' => 'html', 'strict_variables' => true]);
        PublicTemplates::register($twig);
        $twig->addFunction(new TwigFunction('is_granted', static fn (): bool => false));
        $twig->addFunction(new TwigFunction('path', static fn (string $route, array $parameters = []): string => match ($route) {
            'blog_post' => '/blog/'.$parameters['slug'],
            'media_image_variant' => '/media/images/'.$parameters['id'].'/sizes/'.$parameters['width'],
            default => '/'.$route,
        }));
        $twig->addFunction(new TwigFunction('theme_render', static function (string $slot, array $data, array $fragments, mixed $fallback) use (&$cards): string {
            $cards[] = ['slot' => $slot, 'data' => $data, 'fragments' => $fragments];

            return (string) $fallback;
        }, ['is_safe' => ['html']]));

        return $twig->render('@blog/blocks/posts.html.twig', [
            'archive' => $archive, 'settings' => $settings,
            'total_pages' => max(1, (int) ceil($archive->total / $archive->perPage)),
            'previous_url' => $archive->page > 1 ? '/blog?page='.($archive->page - 1) : null,
            'next_url' => $archive->page * $archive->perPage < $archive->total ? '/blog?page='.($archive->page + 1) : null,
        ]);
    }

    private function post(string $slug, ?array $image = null): PublishedPost
    {
        return new PublishedPost($slug, ucfirst($slug), $slug, [], 'An excerpt.', new \DateTimeImmutable('2026-01-01'), featuredImage: $image);
    }
}
