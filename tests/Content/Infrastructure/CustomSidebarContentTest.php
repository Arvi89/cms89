<?php

declare(strict_types=1);

namespace App\Tests\Content\Infrastructure;

use Cms89\Cms\Content\Contracts\DocumentFormat;
use Cms89\Cms\Content\Infrastructure\Sidebar\CustomContentBlockRenderer;
use Cms89\Cms\Content\Infrastructure\Sidebar\CustomContentBlockType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Twig\Environment;

final class CustomSidebarContentTest extends KernelTestCase
{
    public function testCustomContentNormalizesRichDocumentsAndExposesOnlyItsImageReferences(): void
    {
        self::bootKernel();
        $type = new CustomContentBlockType(self::getContainer()->get(DocumentFormat::class));
        $image = str_repeat('a', 64).'.png';
        $settings = $type->normalize([
            'title' => ' About us ',
            'document' => [
                'version' => 1, 'type' => 'doc', 'content' => [
                    ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A reusable introduction.', 'marks' => [['type' => 'bold']]]]],
                    ['type' => 'image', 'attrs' => ['src' => '/media/images/'.$image, 'alt' => 'A portrait', 'caption' => 'Our team']],
                ],
            ],
        ]);
        self::assertSame('About us', $settings['title']);
        self::assertSame([$image], $type->imageIds($settings));
        self::assertSame('document', $type->fields()['document']['type']);
        self::assertSame([], $type->imageIds($type->defaults()));
        self::assertSame($settings, $type->normalize($settings));
    }

    public function testSharedGalleryReferencesKeepThemeUsageSeparateFromImageValidation(): void
    {
        self::bootKernel();
        $type = new CustomContentBlockType(self::getContainer()->get(DocumentFormat::class));
        $image = str_repeat('a', 64).'.png';
        $id = str_repeat('b', 32);
        $settings = $type->normalize(['document' => ['version' => 1, 'type' => 'doc', 'content' => [[
            'type' => 'gallery', 'attrs' => ['galleryId' => $id, 'images' => [['src' => '/media/images/'.$image]]],
        ]]]]);
        self::assertSame([$image], $type->imageIds($settings));
        self::assertSame(['gallery:'.$id], $type->mediaReferenceIds($settings));
        $areas = self::getContainer()->get(\Cms89\Cms\Themes\Application\ThemeAreaConfiguration::class);
        $placements = ['mainSidebar' => [['id' => str_repeat('c', 32), 'type' => 'content.custom', 'settings' => $settings]]];
        self::assertSame([$image], $areas->imageIds($placements));
        self::assertSame(['gallery:'.$id], $areas->mediaReferenceIds($placements));
        $sidebars = self::getContainer()->get(\Cms89\Cms\Themes\Application\ThemeSidebarConfiguration::class);
        $variations = [str_repeat('d', 32) => ['blocks' => $placements['mainSidebar']]];
        self::assertSame([$image], $sidebars->imageIds($variations));
        self::assertSame(['gallery:'.$id], $sidebars->mediaReferenceIds($variations));
    }

    public function testCustomSidebarMarkupEscapesLabelsAndContentAndRendersRichText(): void
    {
        self::bootKernel();
        $type = new CustomContentBlockType(self::getContainer()->get(DocumentFormat::class));
        $settings = $type->normalize([
            'title' => '<About>',
            'document' => ['version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => '<script>alert(1)</script>', 'marks' => [['type' => 'bold']]]]],
            ]],
        ]);
        $view = (new CustomContentBlockRenderer())->present($settings, []);
        $html = self::getContainer()->get(Environment::class)->render($view->template, $view->parameters);
        self::assertStringContainsString('sidebar-widget-title">&lt;About&gt;', $html);
        self::assertStringContainsString('<strong>&lt;script&gt;alert(1)&lt;/script&gt;</strong>', $html);
        self::assertStringNotContainsString('<script>', $html);
        $settings['title'] = '';
        $view = (new CustomContentBlockRenderer())->present($settings, []);
        self::assertStringNotContainsString('<h3', self::getContainer()->get(Environment::class)->render($view->template, $view->parameters));
    }

    public function testCustomContentRejectsDynamicBlocksOversizedDocumentsAndUnknownSettings(): void
    {
        self::bootKernel();
        $type = new CustomContentBlockType(self::getContainer()->get(DocumentFormat::class));
        foreach ([
            ['document' => ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => []]]]]],
            ['document' => ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => str_repeat('x', 25000)]]]]]],
            ['document' => 'not a document'],
            ['title' => str_repeat('x', 81)],
            ['title' => "Hidden\0text"],
            ['unknown' => true],
        ] as $settings) {
            try {
                $type->normalize($settings);
                self::fail('Invalid custom sidebar content must be rejected.');
            } catch (UserFacingError $error) {
                self::assertNotSame('', $error->getMessage());
            }
        }
    }
}
