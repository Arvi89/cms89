<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\History;

use Cms89\Cms\Content\Contracts\EditConflict;
use Cms89\Cms\Content\Contracts\EditorPage;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PageSidebarPolicy;
use Cms89\Cms\Content\Contracts\SidebarPreference;
use Cms89\Cms\History\Contracts\RevisionConflict;
use Cms89\Cms\History\Contracts\RevisionContentMissing;
use Cms89\Cms\History\Contracts\RevisionDocument;
use Cms89\Cms\History\Contracts\RevisionSource;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.revision_source')]
final readonly class PageRevisionSource implements RevisionSource
{
    public function __construct(
        private PageEditor $editor,
        private UrlGeneratorInterface $urls,
        private ?PageSidebarPolicy $sidebars = null,
    ) {
    }

    public function name(): string
    {
        return 'page';
    }

    public function current(string $id): RevisionDocument
    {
        try {
            return $this->document($this->editor->get($id));
        } catch (PageMissing) {
            throw new RevisionContentMissing();
        }
    }

    public function restore(string $id, int $version, array $snapshot): RevisionDocument
    {
        $sidebar = array_key_exists('sidebar', $snapshot) ? SidebarPreference::normalize($snapshot['sidebar']) : null;
        try {
            if (null !== $sidebar && null !== $this->sidebars) {
                $routeKey = $this->editor->get($id)->routeKey;
                $restored = [];
                foreach (SidebarPreference::areas($sidebar) as $choice) {
                    try {
                        $choice = $this->sidebars->validate($choice, $id, $routeKey);
                        if ([] !== $choice) {
                            $restored[$choice['area']] = $choice;
                        }
                    } catch (UserFacingError) {
                        // An unavailable region falls back without discarding other restored choices.
                    }
                }
                $sidebar = isset($sidebar['areas'])
                    ? SidebarPreference::normalize(['areas' => $restored])
                    : (reset($restored) ?: []);
            }
            $item = $this->editor->save(
                $id, $version, $snapshot['title'], $snapshot['slug'], $snapshot['document'],
                showTitle: $snapshot['showTitle'] ?? true,
                showDate: $snapshot['showDate'] ?? true,
                seo: $snapshot['seo'] ?? [],
                sidebar: $sidebar,
            );

            return $this->document($item);
        } catch (EditConflict) {
            throw new RevisionConflict();
        } catch (PageMissing) {
            throw new RevisionContentMissing();
        }
    }

    private function document(EditorPage $item): RevisionDocument
    {
        $snapshot = [
            'title' => $item->title, 'slug' => $item->slug, 'document' => $item->document,
            'showTitle' => $item->showTitle, 'showDate' => $item->showDate,
            'seo' => $item->seo, 'sidebar' => $item->sidebar,
        ];

        return new RevisionDocument($item->id, $item->title, $item->version, $snapshot, $this->urls->generate('admin_editor_edit', ['id' => $item->id]));
    }
}
