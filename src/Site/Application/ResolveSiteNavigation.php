<?php

declare(strict_types=1);

namespace App\Site\Application;

use App\Site\Contracts\NavigationTarget;
use App\Site\Contracts\NavigationTargets;
use App\Site\Contracts\NavigationUrl;
use App\Site\Contracts\SiteNavigation;
use App\Site\Domain\SiteSettingsRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(SiteNavigation::class)]
final readonly class ResolveSiteNavigation implements SiteNavigation
{
    public function __construct(private SiteSettingsRepository $settings, private NavigationTargets $targets)
    {
    }

    public function homepageId(): ?string
    {
        $id = $this->settings->get()?->getHomepageId();
        if (null === $id) {
            return null;
        }
        $target = $this->targets->find('page', $id);

        return $this->published($target) ? $id : null;
    }

    public function primary(string $homeUrl = '/', bool $includeBreadcrumbOnly = false): array
    {
        $homepageId = $this->homepageId();
        $homepageUrl = null === $homepageId ? null : $this->targets->find('page', $homepageId)?->url;

        return $this->level($this->settings->get()?->getItems() ?? [], $homepageId, $homeUrl, $homepageUrl, $includeBreadcrumbOnly);
    }

    /** @param list<array<string, mixed>> $items
     * @return list<array{id: string, label: string, url: ?string, children: array}>
     */
    private function level(
        array $items,
        ?string $homepageId,
        string $homeUrl,
        ?string $homepageUrl,
        bool $includeBreadcrumbOnly,
    ): array {
        $result = [];
        foreach ($items as $item) {
            if (!$includeBreadcrumbOnly && ($item['breadcrumbOnly'] ?? false)) {
                continue;
            }

            $url = null;
            if ('url' === $item['type']) {
                if (!NavigationUrl::isSafe($item['target'])) {
                    continue;
                }
                $url = $item['target'];
            } elseif ('group' !== $item['type']) {
                $target = $this->targets->find($item['type'], $item['target']);
                if (!$this->published($target)) {
                    continue;
                }
                $url = (('page' === $item['type'] && $item['target'] === $homepageId) || (null !== $homepageUrl && $target->url === $homepageUrl)) ? $homeUrl : $target->url;
            }
            $children = $this->level($item['children'], $homepageId, $homeUrl, $homepageUrl, $includeBreadcrumbOnly);
            if (null === $url && [] === $children) {
                continue;
            }
            $result[] = ['id' => $item['id'], 'label' => $item['label'], 'url' => $url, 'children' => $children];
        }

        return $result;
    }

    private function published(?NavigationTarget $target): bool
    {
        return null !== $target && null !== $target->url && 'published' === $target->status && NavigationUrl::isSafe($target->url);
    }
}
