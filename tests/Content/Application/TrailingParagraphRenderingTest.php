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

    public function testSectionsAndColumnsDropTheEmptyParagraphTheEditorLeavesAfterTheirLastBlock(): void
    {
        $text = static fn (string $words): array => ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $words]]];
        $empty = ['type' => 'paragraph'];
        $rule = ['type' => 'horizontalRule'];
        $section = ['type' => 'section', 'attrs' => ['tone' => 'default', 'width' => 'content', 'spacing' => 'normal'], 'content' => [
            ['type' => 'columns', 'attrs' => ['layout' => 'two'], 'content' => [
                ['type' => 'column', 'content' => [$rule, $empty]],
                ['type' => 'column', 'content' => [$text('A'), $empty, $text('B'), $empty, $empty]],
            ]],
            $empty,
        ]];

        self::assertSame(
            '<section class="composer-section" data-tone="default" data-width="content" data-spacing="normal"><div class="composer-section-inner">'
            .'<div class="composer-columns" data-layout="two"><div class="composer-column"><hr></div><div class="composer-column"><p>A</p><p><br></p><p>B</p></div></div>'
            .'</div></section>',
            $this->render([$section]),
        );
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
