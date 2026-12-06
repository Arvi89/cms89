<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\History;

use App\Blog\Contracts\EditConflict;
use App\Blog\Contracts\EditorPost;
use App\Blog\Contracts\PostEditor;
use App\Blog\Contracts\PostMissing;
use App\Blog\Contracts\TaxonomyCatalog;
use App\History\Contracts\RevisionConflict;
use App\History\Contracts\RevisionContentMissing;
use App\History\Contracts\RevisionDocument;
use App\History\Contracts\RevisionSource;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.revision_source')]
final readonly class PostRevisionSource implements RevisionSource
{
    public function __construct(
        private PostEditor $editor,
        private UrlGeneratorInterface $urls,
        private TaxonomyCatalog $taxonomy,
    ) {
    }

    public function name(): string
    {
        return 'post';
    }

    public function current(string $id): RevisionDocument
    {
        try {
            return $this->document($this->editor->get($id));
        } catch (PostMissing) {
            throw new RevisionContentMissing();
        }
    }

    public function restore(string $id, int $version, array $snapshot): RevisionDocument
    {
        try {
            $item = $this->editor->save(
                $id, $version, $snapshot['title'], $snapshot['slug'], $snapshot['document'],
                showTitle: $snapshot['showTitle'] ?? true,
                showDate: $snapshot['showDate'] ?? true,
                excerpt: $snapshot['excerpt'] ?? '',
                featuredImage: $snapshot['featuredImage'] ?? null,
                taxonomyIds: $snapshot['taxonomyIds'] ?? [],
                seo: $snapshot['seo'] ?? [],
                reading: $snapshot['reading'] ?? [],
            );

            return $this->document($item);
        } catch (EditConflict) {
            throw new RevisionConflict();
        } catch (PostMissing) {
            throw new RevisionContentMissing();
        }
    }

    private function document(EditorPost $item): RevisionDocument
    {
        $snapshot = [
            'title' => $item->title, 'slug' => $item->slug, 'document' => $item->document,
            'showTitle' => $item->showTitle, 'showDate' => $item->showDate,
            'seo' => $item->seo,
            'excerpt' => $item->excerpt, 'featuredImage' => $item->featuredImage,
            'taxonomyIds' => $item->taxonomyIds, 'reading' => $item->reading,
        ];

        $labels = [];
        foreach ($this->taxonomy->list() as $term) {
            $labels[$term->id] = ucfirst($term->type).': '.$term->name;
        }

        return new RevisionDocument($item->id, $item->title, $item->version, $snapshot, $this->urls->generate('admin_post_editor_edit', ['id' => $item->id]), ['taxonomyIds' => $labels]);
    }
}
