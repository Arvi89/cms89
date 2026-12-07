<?php

declare(strict_types=1);

namespace App\Tests\Content\Application;

use Cms89\Cms\Content\Contracts\BlockPresentation;
use Cms89\Cms\Content\Contracts\DocumentFormat;
use Cms89\Cms\Content\Contracts\DynamicBlockRenderer;
use Cms89\Cms\Content\Contracts\DynamicBlockType;
use Cms89\Cms\Content\Infrastructure\Documents\RegisteredDynamicBlocks;
use Cms89\Cms\Content\Infrastructure\Documents\ValidatedDocumentFormat;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class DynamicBlocksTest extends KernelTestCase
{
    public function testRegisteredBlockSettingsAreNormalizedAndPreservedWithoutEmbeddingResults(): void
    {
        self::bootKernel();
        $documents = self::getContainer()->get(DocumentFormat::class);
        $document = $documents->normalize($this->document(['name' => 'blog.posts', 'settings' => ['layout' => 'grid', 'pageSize' => 6]]));
        self::assertSame('grid', $document['content'][0]['attrs']['settings']['layout']);
        self::assertSame(3, $document['content'][0]['attrs']['settings']['columns']);
        self::assertTrue($document['content'][0]['attrs']['settings']['showImage']);
        self::assertSame(6, $document['content'][0]['attrs']['settings']['pageSize']);
        self::assertSame($document, $documents->normalize($document));
        self::assertSame([], $documents->imageIds($document));
        self::assertSame('', $documents->plainText($document));
    }

    #[DataProvider('invalidBlocks')]
    public function testInvalidOrUnregisteredBlocksCannotEnterSavedDocuments(array $attrs): void
    {
        self::bootKernel();
        $this->expectException(UserFacingError::class);
        self::getContainer()->get(DocumentFormat::class)->normalize($this->document($attrs));
    }

    public static function invalidBlocks(): iterable
    {
        yield 'unknown block' => [['name' => 'unknown.block', 'settings' => []]];
        yield 'unsafe name' => [['name' => '<script>', 'settings' => []]];
        yield 'unknown setting' => [['name' => 'blog.posts', 'settings' => ['template' => '@cms/base.html.twig']]];
        yield 'unbounded query' => [['name' => 'blog.posts', 'settings' => ['pageSize' => 100000]]];
        yield 'unsupported columns' => [['name' => 'blog.posts', 'settings' => ['columns' => 10]]];
        yield 'string boolean' => [['name' => 'blog.posts', 'settings' => ['showImage' => 'false']]];
        yield 'nested settings' => [['name' => 'blog.posts', 'settings' => ['layout' => ['grid']]]];
    }

    #[DataProvider('invalidPlacements')]
    public function testInvalidBlockPlacementsAreRejected(array $document, string $message): void
    {
        self::bootKernel();
        $this->expectException(UserFacingError::class);
        $this->expectExceptionMessage($message);
        self::getContainer()->get(DocumentFormat::class)->normalize($document);
    }

    public static function invalidPlacements(): iterable
    {
        $node = ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => []]];
        yield 'multiple paginated feeds' => [
            ['version' => 1, 'type' => 'doc', 'content' => [$node, $node]],
            'Use at most one paginated content block per page.',
        ];
        yield 'feed nested inside another block' => [
            ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'blockquote', 'content' => [$node]]]],
            'Unsupported block or text type "dynamicBlock" inside "blockquote".',
        ];
    }

    public function testAnotherFeatureRegistersValidationAndPresentationWithoutChangesToTheDocumentEngine(): void
    {
        $type = new class implements DynamicBlockType {
            public function name(): string
            {
                return 'example.banner';
            }

            public function maxInstances(): int
            {
                return 2;
            }

            public function normalize(array $settings): array
            {
                return ['tone' => ($settings['tone'] ?? '') === 'blue' ? 'blue' : 'neutral'];
            }
        };
        $renderer = new class implements DynamicBlockRenderer {
            public function name(): string
            {
                return 'example.banner';
            }

            public function present(array $settings, array $context): BlockPresentation
            {
                return new BlockPresentation('@example/banner.html.twig', ['tone' => $settings['tone'], 'page' => $context['pageNumber']]);
            }
        };
        $blocks = new RegisteredDynamicBlocks([$type], [$renderer]);
        $format = new ValidatedDocumentFormat($blocks);
        $document = $format->normalize($this->document(['name' => 'example.banner', 'settings' => ['tone' => 'blue']]));
        self::assertSame('blue', $document['content'][0]['attrs']['settings']['tone']);
        $view = $blocks->present('example.banner', ['tone' => 'blue'], ['pageNumber' => 2]);
        self::assertSame('@example/banner.html.twig', $view->template);
        self::assertSame(['tone' => 'blue', 'page' => 2], $view->parameters);
        self::assertNull($blocks->present('missing.feature', [], []));
    }

    public function testUnknownBlockDoesNotClaimPagination(): void
    {
        $blocks = new RegisteredDynamicBlocks([], []);
        self::assertFalse($blocks->hasPagination($this->document(['name' => 'missing.block', 'settings' => []])));
    }

    private function document(array $attrs): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'dynamicBlock', 'attrs' => $attrs]]];
    }
}
