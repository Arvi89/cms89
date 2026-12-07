<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\UI;

use Cms89\Cms\Blog\Contracts\PostLibrary;
use Cms89\Cms\Content\Contracts\PageLibrary;
use Cms89\Cms\Media\Contracts\GalleryLibrary;
use Cms89\Cms\Media\Contracts\MediaSearch;
use Cms89\Cms\Patterns\Contracts\PatternLibrary;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Themes\Contracts\AppearanceThemes;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class WorkspaceSearch
{
    private const RESULTS_PER_TYPE = 5;

    public function __construct(
        private PageLibrary $pages,
        private PostLibrary $posts,
        private MediaSearch $media,
        private GalleryLibrary $galleries,
        private PatternLibrary $patterns,
        private PluginManager $plugins,
        private AppearanceThemes $themes,
        private UrlGeneratorInterface $urls,
    ) {
    }

    /** @return array{items: list<array{label: string, detail: string, url: string}>, more: list<array{label: string, url: string}>} */
    public function results(string $query, bool $administrator): array
    {
        $query = trim($query);
        $items = $more = [];
        if ('' === $query) {
            return ['items' => [], 'more' => []];
        }

        $libraries = [
            ['Page', $this->pages->list($query, 'all', 1), 'admin_editor_edit', 'admin_pages'],
            ['Post', $this->posts->list($query, 'all', 1), 'admin_post_editor_edit', 'admin_posts'],
        ];
        foreach ($libraries as [$kind, $library, $editorRoute, $libraryRoute]) {
            foreach (array_slice($library['items'], 0, self::RESULTS_PER_TYPE) as $item) {
                $status = match (true) {
                    'draft' === $item['status'] => 'Draft',
                    (bool) $item['hasUnpublishedChanges'] => 'Unpublished changes',
                    default => 'Published',
                };
                $items[] = [
                    'label' => '' !== trim($item['title']) ? $item['title'] : 'Untitled '.strtolower($kind),
                    'detail' => $kind.' · '.$status,
                    'url' => $this->urls->generate($editorRoute, ['id' => $item['id']]),
                ];
            }
            if ($library['total'] > self::RESULTS_PER_TYPE) {
                $more[] = [
                    'label' => 'All matching '.strtolower($kind).'s',
                    'url' => $this->urls->generate($libraryRoute, ['q' => $query]),
                ];
            }
        }

        $files = $this->media->matchingFiles($query, self::RESULTS_PER_TYPE + 1);
        foreach (array_slice($files, 0, self::RESULTS_PER_TYPE) as $file) {
            $items[] = [
                'label' => $file['name'],
                'detail' => 'Media · '.('document' === $file['kind'] ? 'PDF' : ucfirst($file['kind'])),
                'url' => $this->urls->generate('admin_media_index', ['asset' => $file['id'], 'q' => $query]),
            ];
        }
        if (count($files) > self::RESULTS_PER_TYPE) {
            $more[] = ['label' => 'All matching media', 'url' => $this->urls->generate('admin_media_index', ['q' => $query])];
        }

        $galleries = $this->galleries->list($query, limit: self::RESULTS_PER_TYPE);
        foreach ($galleries->items as $gallery) {
            $items[] = [
                'label' => $gallery->name,
                'detail' => 'Gallery',
                'url' => $this->urls->generate('admin_media_index', ['view' => 'galleries', 'gallery' => $gallery->id, 'q' => $query]),
            ];
        }
        if ($galleries->total > self::RESULTS_PER_TYPE) {
            $more[] = ['label' => 'All matching galleries', 'url' => $this->urls->generate('admin_media_index', ['view' => 'galleries', 'q' => $query])];
        }

        if (mb_strlen($query) <= 100) {
            $patterns = $this->patterns->search($query, limit: self::RESULTS_PER_TYPE);
            foreach ($patterns->items as $pattern) {
                $items[] = ['label' => $pattern->name, 'detail' => 'Pattern', 'url' => $this->urls->generate('admin_pattern_edit', ['id' => $pattern->id])];
            }
            if ($patterns->total > self::RESULTS_PER_TYPE) {
                $more[] = ['label' => 'All matching patterns', 'url' => $this->urls->generate('admin_patterns', ['search' => $query])];
            }
        }

        if ($administrator) {
            $catalog = array_filter($this->plugins->all(), static fn ($plugin): bool => false !== mb_stripos($plugin->name.' '.$plugin->id.' '.$plugin->description, $query));
            foreach (array_slice($catalog, 0, self::RESULTS_PER_TYPE) as $plugin) {
                $state = $plugin->enabled ? 'Enabled' : ($plugin->compatible ? 'Disabled' : 'Setup needed');
                $items[] = [
                    'label' => $plugin->name,
                    'detail' => 'Plugin · '.$state,
                    'url' => $this->urls->generate('admin_plugins', ['q' => $query, '_fragment' => 'plugin-'.$plugin->id]),
                ];
            }
            if (count($catalog) > self::RESULTS_PER_TYPE) {
                $more[] = ['label' => 'All matching plugins', 'url' => $this->urls->generate('admin_plugins', ['q' => $query])];
            }

            $themes = array_filter($this->themes->listed(), static fn ($theme): bool => false !== mb_stripos($theme->name.' '.$theme->id, $query));
            foreach (array_slice($themes, 0, self::RESULTS_PER_TYPE) as $theme) {
                $items[] = [
                    'label' => $theme->name,
                    'detail' => 'Theme · Customize',
                    'url' => $this->urls->generate('admin_theme_design', ['id' => $theme->id]),
                ];
            }
            if (count($themes) > self::RESULTS_PER_TYPE) {
                $more[] = ['label' => 'Browse installed themes', 'url' => $this->urls->generate('admin_themes')];
            }
        }

        return ['items' => $items, 'more' => $more];
    }
}
