<?php

declare(strict_types=1);

namespace App\Tests\Content\Application;

use Cms89\Cms\Content\Domain\Document;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Twig\Environment;

final class TrailingParagraphRenderingTest extends KernelTestCase
{
    public function testTheEditorsTrailingEmptyParagraphsAddNoBlankSpaceButBlankLinesBetweenTextStay(): void
    {
        $text = static fn (string $words): array => ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $words]]];
        $empty = ['type' => 'paragraph'];

        self::assertSame('<p>First</p><p><br></p><p>Last</p>', $this->render([$text('First'), $empty, $text('Last'), $empty, $empty]));
        self::assertSame('<p>Only</p>', $this->render([$text('Only'), ['type' => 'paragraph', 'attrs' => ['textAlign' => 'center']]]));
        self::assertSame('<hr>', $this->render([['type' => 'horizontalRule'], $empty]));
        self::assertSame('', $this->render([$empty]));
    }

    /** @param list<array<string, mixed>> $content */
    private function render(array $content): string
    {
        $document = Document::fromArray(['version' => 1, 'type' => 'doc', 'content' => $content]);

        return trim(self::getContainer()->get(Environment::class)
            ->createTemplate('{% import "@cms/document.html.twig" as document_ui %}{{ document_ui.node(document) }}')
            ->render(['document' => $document->toArray()]));
    }
}
