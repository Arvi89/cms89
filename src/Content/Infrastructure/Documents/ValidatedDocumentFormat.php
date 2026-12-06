<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Documents;

use App\Content\Application\DynamicBlocks;
use App\Content\Contracts\DocumentFormat;
use App\Content\Domain\Document;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(DocumentFormat::class)]
final readonly class ValidatedDocumentFormat implements DocumentFormat
{
    public function __construct(private DynamicBlocks $blocks)
    {
    }

    public function normalize(array $document): array
    {
        $normalized = Document::fromArray($document)->toArray();
        $instances = [];
        $normalized = $this->normalizeNode($normalized, $instances);
        $this->blocks->validateInstances($instances);

        return Document::fromArray($normalized)->toArray();
    }

    private function normalizeNode(array $node, array &$instances): array
    {
        if ('dynamicBlock' === $node['type']) {
            $name = $node['attrs']['name'];
            $node['attrs']['settings'] = $this->blocks->normalize($name, $node['attrs']['settings']);
            $instances[] = ['name' => $name, 'settings' => $node['attrs']['settings']];
        }
        foreach ($node['content'] ?? [] as $index => $child) {
            $node['content'][$index] = $this->normalizeNode($child, $instances);
        }

        return $node;
    }

    public function plainText(array $document): string
    {
        return Document::fromArray($document)->toPlainText();
    }

    public function imageIds(array $document): array
    {
        return Document::fromArray($this->normalize($document))->mediaIds();
    }

    public function mediaReferenceIds(array $document): array
    {
        return Document::fromArray($this->normalize($document))->mediaReferenceIds();
    }
}
