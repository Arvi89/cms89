<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Twig;

use Cms89\Cms\Site\Contracts\NavigationUrl;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Contracts\Translation\TranslatorInterface;
use Twig\Attribute\AsTwigFunction;

final readonly class PublicBreadcrumbs
{
    public function __construct(
        private SiteNavigation $navigation,
        private UrlGeneratorInterface $urls,
        private RequestStack $requests,
        private TranslatorInterface $translator,
    ) {
    }

    #[AsTwigFunction('breadcrumb_title')]
    public function title(string $documentTitle): string
    {
        return trim(explode(' · ', html_entity_decode(strip_tags($documentTitle), \ENT_QUOTES | \ENT_HTML5, 'UTF-8'), 2)[0]);
    }

    /**
     * @param list<array{label: string, url: ?string}> $parents
     *
     * @return list<array{label: string, url: ?string}>
     */
    #[AsTwigFunction('site_breadcrumbs')]
    public function items(string $title, string $locale, array $parents = []): array
    {
        $request = $this->requests->getMainRequest();
        if (null === $request) {
            return [];
        }
        $home = $this->urls->generate('cms89_home');
        $current = $request->getBaseUrl().$request->getPathInfo();
        if ($current === $home) {
            return [];
        }

        $tree = $this->navigation->primary($home, includeBreadcrumbOnly: true);
        $homeBranch = $this->branch($tree, $home);
        $homeItem = end($homeBranch);
        $crumbs = [['label' => $homeItem['label'] ?? $this->label('Home', $locale), 'url' => $home]];
        $branch = $this->branch($tree, $current);
        if ([] !== $branch) {
            $title = array_pop($branch)['label'];
        } elseif ([] === $parents) {
            $route = $request->attributes->get('_route');
            if (is_string($route) && str_starts_with($route, 'blog_') && 'blog_index' !== $route) {
                $parents[] = ['label' => $this->label('Blog', $locale), 'url' => $this->urls->generate('blog_index')];
            } elseif (str_starts_with($request->getPathInfo(), '/account/')) {
                $parents[] = ['label' => $this->label('My account', $locale), 'url' => $this->urls->generate('member_account')];
            }
        }

        $ancestors = [];
        foreach ($parents as $parent) {
            $url = $parent['url'];
            $parentBranch = null !== $url && $this->isLocalPath($url) ? $this->branch($tree, $url) : [];
            array_push($ancestors, ...($parentBranch ?: [$parent]));
        }

        $seen = [$home => true, $current => true];
        foreach ([...$ancestors, ...$branch] as $item) {
            $url = $item['url'];
            if (null !== $url && (isset($seen[$url]) || !$this->isLocalPath($url))) {
                continue;
            }
            $crumbs[] = ['label' => $item['label'], 'url' => $url];
            if (null !== $url) {
                $seen[$url] = true;
            }
        }
        $crumbs[] = ['label' => '' === $title ? $this->label('Current page', $locale) : $title, 'url' => null];

        return $crumbs;
    }

    /**
     * @param list<array{id: string, label: string, url: ?string, children: array}> $items
     *
     * @return list<array{label: string, url: ?string}>
     */
    private function branch(array $items, string $path): array
    {
        foreach ($items as $item) {
            $crumb = ['label' => $item['label'], 'url' => $item['url']];
            if ($item['url'] === $path) {
                return [$crumb];
            }
            $nested = $this->branch($item['children'], $path);
            if ([] !== $nested) {
                return [$crumb, ...$nested];
            }
        }

        return [];
    }

    private function isLocalPath(string $url): bool
    {
        return str_starts_with($url, '/') && NavigationUrl::isSafe($url);
    }

    private function label(string $message, string $locale): string
    {
        return $this->translator->trans($message, domain: 'site_navigation', locale: $locale);
    }
}
