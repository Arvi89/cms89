<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Sidebar;

use Cms89\Cms\Content\Contracts\DocumentFormat;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Cms89\Cms\Themes\Contracts\SidebarMediaReferences;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_type')]
final readonly class CustomContentBlockType implements SidebarBlockType, SidebarMediaReferences
{
    public function __construct(private DocumentFormat $documents)
    {
    }

    public function name(): string
    {
        return 'content.custom';
    }

    public function label(): string
    {
        return 'Custom content';
    }

    public function fields(): array
    {
        return [
            'title' => ['type' => 'text', 'label' => 'Heading', 'maxLength' => 80],
            'document' => ['type' => 'document', 'label' => 'Content', 'help' => 'Write content or insert a copy of a saved pattern.'],
        ];
    }

    public function defaults(): array
    {
        return ['title' => '', 'document' => ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph']]]];
    }

    public function normalize(array $settings): array
    {
        if (array_diff(array_keys($settings), ['title', 'document'])) {
            throw new UserFacingError('Unsupported custom content setting.');
        }
        $settings = array_replace($this->defaults(), $settings);
        if (!is_string($settings['title']) || mb_strlen($settings['title']) > 80 || preg_match('/[\p{Cc}]/u', $settings['title'])) {
            throw new UserFacingError('Use a sidebar heading of at most 80 characters.');
        }
        if (!is_array($settings['document']) || strlen(json_encode($settings['document'], JSON_THROW_ON_ERROR)) > 25000) {
            throw new UserFacingError('Keep custom sidebar content below 25 KB.');
        }
        $document = $this->documents->normalize($settings['document']);
        foreach ($document['content'] ?? [] as $node) {
            if ('dynamicBlock' === $node['type']) {
                throw new UserFacingError('Use text, images, or a saved pattern without dynamic blocks in a sidebar.');
            }
        }
        if (strlen(json_encode($document, JSON_THROW_ON_ERROR)) > 25000) {
            throw new UserFacingError('Keep custom sidebar content below 25 KB.');
        }

        return ['title' => trim($settings['title']), 'document' => $document];
    }

    public function imageIds(array $settings): array
    {
        return $this->documents->imageIds($this->normalize($settings)['document']);
    }

    public function mediaReferenceIds(array $settings): array
    {
        return $this->documents->mediaReferenceIds($this->normalize($settings)['document']);
    }
}
