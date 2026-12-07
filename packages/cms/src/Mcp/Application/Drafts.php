<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Application;

use Cms89\Cms\Blog\Contracts\EditConflict as PostConflict;
use Cms89\Cms\Blog\Contracts\EditorPost;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Blog\Contracts\PostMissing;
use Cms89\Cms\Content\Contracts\EditConflict;
use Cms89\Cms\Content\Contracts\EditorPage;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

final readonly class Drafts
{
    private array $catalogs;

    public function __construct(
        private PageEditor $pages,
        private PostEditor $posts,
        #[AutowireIterator('app.mcp_draft_catalog')] iterable $catalogs,
    ) {
        $items = [];
        foreach ($catalogs as $catalog) {
            $items[$catalog->type()] = $catalog;
        }
        $this->catalogs = $items;
    }

    private function type(string $type): void
    {
        if (!in_array($type, ['page', 'post'], true)) {
            throw new UserFacingError('Choose page or post.');
        }
    }

    private function item(string $type, string $id): EditorPage|EditorPost
    {
        $this->type($type);
        if (!preg_match('/^[a-f0-9]{32}$/D', $id)) {
            throw new UserFacingError('Use a content ID returned by search_content.');
        }
        try {
            return 'page' === $type ? $this->pages->get($id) : $this->posts->get($id);
        } catch (PageMissing|PostMissing) {
            throw new UserFacingError('This content is no longer available.');
        }
    }

    public function search(string $type, string $query, int $offset, int $limit): array
    {
        $this->type($type);
        if (mb_strlen($query) > 100 || $offset < 0 || $offset > 100000 || $limit < 1 || $limit > 50) {
            throw new UserFacingError('Use a search below 100 characters and a page size from one to fifty.');
        }

        return ['type' => $type, ...$this->catalogs[$type]->search(trim($query), $offset, $limit)];
    }

    public function get(string $type, string $id): array
    {
        return ['type' => $type, ...get_object_vars($this->item($type, $id))];
    }

    private function summary(string $type, EditorPage|EditorPost $item): array
    {
        return ['type' => $type, 'id' => $item->id, 'title' => $item->title, 'slug' => $item->slug, 'version' => $item->version, 'status' => $item->status, 'hasUnpublishedChanges' => $item->hasUnpublishedChanges];
    }

    public function create(string $type, string $title, string $slug, array $document): array
    {
        $this->type($type);
        $id = bin2hex(random_bytes(16));
        $item = 'page' === $type ? $this->pages->save($id, 0, $title, $slug, $document) : $this->posts->save($id, 0, $title, $slug, $document);

        return $this->summary($type, $item);
    }

    public function update(string $type, string $id, int $expectedVersion, array $changes): array
    {
        $item = $this->item($type, $id);
        if ($expectedVersion < 1 || $item->version !== $expectedVersion) {
            throw new UserFacingError('Content changed. Read it again and review the current draft before retrying with a new requestId.');
        }
        $allowed = ['title', 'slug', 'document', 'showTitle', 'showDate', 'seo', ...('page' === $type ? ['sidebar'] : ['excerpt', 'featuredImage', 'taxonomyIds', 'reading'])];
        if (!$changes || array_is_list($changes) || array_diff(array_keys($changes), $allowed)) {
            throw new UserFacingError('Provide supported draft fields only. Publication and status cannot be changed through MCP.');
        }
        foreach ($changes as $key => $value) {
            $valid = match ($key) {
                'title','slug','excerpt' => is_string($value),
                'showTitle','showDate' => is_bool($value),
                'featuredImage' => null === $value || is_array($value),
                default => is_array($value),
            };
            if (!$valid) {
                throw new UserFacingError('Invalid draft field: '.$key.'.');
            }
        }
        $current = get_object_vars($item);
        $values = [...$current, ...$changes];
        foreach (['seo', ...('post' === $type ? ['reading'] : [])] as $field) {
            if (array_key_exists($field, $changes)) {
                $values[$field] = array_replace($current[$field], $changes[$field]);
            }
        }
        if ('post' === $type && is_array($changes['featuredImage'] ?? null) && is_array($current['featuredImage'])) {
            $values['featuredImage'] = array_replace($current['featuredImage'], $changes['featuredImage']);
        }
        try {
            $saved = 'page' === $type
                ? $this->pages->save($id, $expectedVersion, $values['title'], $values['slug'], $values['document'], $values['showTitle'], $values['showDate'], $values['seo'], $values['sidebar'])
                : $this->posts->save($id, $expectedVersion, $values['title'], $values['slug'], $values['document'], $values['showTitle'], $values['showDate'], $values['excerpt'], $values['featuredImage'], $values['taxonomyIds'], $values['seo'], $values['reading']);
        } catch (EditConflict|PostConflict) {
            throw new UserFacingError('Content changed. Read it again before retrying with a new requestId.');
        }

        return $this->summary($type, $saved);
    }
}
