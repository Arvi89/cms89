<?php

declare(strict_types=1);

namespace App\Tests\Content\Application;

use Cms89\Cms\Content\Domain\Document;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Twig\Environment;

final class AlignmentRenderingTest extends KernelTestCase
{
    public function testValidatedAlignmentSurvivesRoundTripAndRendersWithoutInlineCss(): void
    {
        self::bootKernel();
        $document = Document::fromArray(['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'attrs' => ['textAlign' => 'center'], 'content' => [['type' => 'text', 'text' => 'Centered']]],
            ['type' => 'heading', 'attrs' => ['level' => 3, 'textAlign' => 'right'], 'content' => [['type' => 'text', 'text' => 'Right heading']]],
            ['type' => 'paragraph', 'attrs' => ['textAlign' => 'justify'], 'content' => [['type' => 'text', 'text' => 'Justified']]],
            ['type' => 'paragraph', 'attrs' => ['textAlign' => null], 'content' => [['type' => 'text', 'text' => 'Default']]],
        ]]);
        self::assertSame($document->toArray(), Document::fromArray($document->toArray())->toArray());
        self::assertArrayNotHasKey('attrs', $document->toArray()['content'][3]);
        self::assertSame(['level' => 3, 'textAlign' => 'right'], $document->toArray()['content'][1]['attrs']);
        $html = self::getContainer()->get(Environment::class)
            ->createTemplate('{% import "@cms/document.html.twig" as document_ui %}{{ document_ui.node(document) }}')
            ->render(['document' => $document->toArray()]);
        self::assertStringContainsString('<p data-text-align="center">Centered</p>', $html);
        self::assertStringContainsString('<h3 data-text-align="right">Right heading</h3>', $html);
        self::assertStringContainsString('<p data-text-align="justify">Justified</p>', $html);
        self::assertStringContainsString('<p>Default</p>', $html);
        self::assertStringNotContainsString('style=', $html);
    }

    public function testExplicitLeftAlignmentKeepsLegacyDocumentShape(): void
    {
        $document = Document::fromArray(['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'attrs' => ['textAlign' => 'left'], 'content' => [['type' => 'text', 'text' => 'Text']]],
        ]]);
        self::assertSame(Document::fromPlainText('Text')->toArray(), $document->toArray());
    }

    public function testArbitraryAlignmentCssIsRejected(): void
    {
        $this->expectException(UserFacingError::class);
        Document::fromArray(['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'heading', 'attrs' => ['level' => 2, 'textAlign' => 'center; color:red']],
        ]]);
    }
}
