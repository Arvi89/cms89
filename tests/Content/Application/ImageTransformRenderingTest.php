<?php

declare(strict_types=1);

namespace App\Tests\Content\Application;

use Cms89\Cms\Content\Domain\Document;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Twig\Environment;

final class ImageTransformRenderingTest extends KernelTestCase
{
    private static function image(array $attrs = []): array
    {
        return ['type' => 'image', 'attrs' => [
            'src' => '/media/images/'.str_repeat('a', 64).'.png',
            'alt' => 'A landscape', 'caption' => 'An upright caption', 'size' => 'medium',
            ...$attrs,
        ]];
    }

    private static function document(array $attrs = []): Document
    {
        return Document::fromArray(['version' => 1, 'type' => 'doc', 'content' => [self::image($attrs)]]);
    }

    public function testDefaultsKeepLegacyImageDocumentsUnchanged(): void
    {
        $legacy = self::document();
        $defaults = self::document([
            'width' => null, 'rotation' => 0, 'flipX' => false, 'flipY' => false,
            'imageAlign' => 'center', 'naturalWidth' => null, 'naturalHeight' => null,
        ]);
        self::assertSame($legacy->toArray(), $defaults->toArray());
        self::assertSame(['src', 'alt', 'caption', 'size'], array_keys($defaults->toArray()['content'][0]['attrs']));
    }

    public function testImageTransformRenderingUsesOnlyValidatedNumericStylesAndLeavesCaptionOutside(): void
    {
        self::bootKernel();
        $document = self::document([
            'width' => 55, 'rotation' => 90, 'flipX' => true, 'flipY' => true, 'imageAlign' => 'right',
            'naturalWidth' => 3, 'naturalHeight' => 2,
            'style' => 'background:url(javascript:bad)', 'onclick' => 'alert(1)',
        ]);
        self::assertSame($document->toArray(), Document::fromArray($document->toArray())->toArray());
        $html = self::getContainer()->get(Environment::class)
            ->createTemplate('{% import "@cms/document.html.twig" as document_ui %}{{ document_ui.node(document) }}')
            ->render(['document' => $document->toArray()]);
        foreach (['data-width="55"', 'data-rotation="90"', 'data-flip-x="true"', 'data-flip-y="true"', 'data-image-align="right"', 'data-natural-width="3"', 'data-natural-height="2"'] as $attribute) {
            self::assertStringContainsString($attribute, $html);
        }
        self::assertStringContainsString('style="--image-width: 55%"', $html);
        self::assertStringContainsString('class="image-frame has-dimensions" style="--image-aspect: 3 / 2; --image-ratio: 1.5"', $html);
        self::assertStringContainsString('</div><figcaption>An upright caption</figcaption>', $html);
        self::assertStringNotContainsString('javascript', $html);
        self::assertStringNotContainsString('onclick', $html);
        self::assertStringNotContainsString('transform:', $html);
    }

    #[DataProvider('invalidTransforms')]
    public function testInvalidTransformsAreRejectedAtTheDocumentBoundary(array $attrs): void
    {
        $this->expectException(UserFacingError::class);
        self::document($attrs);
    }

    public static function invalidTransforms(): iterable
    {
        yield 'width below minimum' => [['width' => 9]];
        yield 'width above maximum' => [['width' => 101]];
        yield 'width CSS injection' => [['width' => '55%;position:fixed']];
        yield 'fractional width' => [['width' => 55.5]];
        yield 'invalid angle' => [['rotation' => 45]];
        yield 'angle string' => [['rotation' => '90']];
        yield 'angle null' => [['rotation' => null]];
        yield 'flip string' => [['flipX' => 'false']];
        yield 'flip number' => [['flipY' => 1]];
        yield 'flip null' => [['flipX' => null]];
        yield 'alignment CSS injection' => [['imageAlign' => 'right;position:fixed']];
        yield 'alignment null' => [['imageAlign' => null]];
        yield 'width dimension alone' => [['naturalWidth' => 3]];
        yield 'height dimension alone' => [['naturalHeight' => 2]];
        yield 'zero dimension' => [['naturalWidth' => 0, 'naturalHeight' => 2]];
        yield 'dimension string' => [['naturalWidth' => '3', 'naturalHeight' => 2]];
        yield 'dimension too large' => [['naturalWidth' => 20000001, 'naturalHeight' => 1]];
        yield 'too many pixels' => [['naturalWidth' => 10000, 'naturalHeight' => 10000]];
        yield 'quarter turn without dimensions' => [['rotation' => 90]];
        yield 'third quarter turn without dimensions' => [['rotation' => 270]];
    }

    public function testHalfTurnAndFlipsSupportLegacyImagesWithoutKnownDimensions(): void
    {
        self::bootKernel();
        $document = self::document(['rotation' => 180, 'flipY' => true, 'width' => 10]);
        $html = self::getContainer()->get(Environment::class)
            ->createTemplate('{% import "@cms/document.html.twig" as document_ui %}{{ document_ui.node(document) }}')
            ->render(['document' => $document->toArray()]);
        self::assertStringContainsString('data-rotation="180"', $html);
        self::assertStringContainsString('data-flip-y="true"', $html);
        self::assertStringContainsString('<div class="image-frame"><img ', $html);
        self::assertStringNotContainsString('has-dimensions', $html);
    }
}
