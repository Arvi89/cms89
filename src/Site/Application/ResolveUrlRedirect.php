<?php

declare(strict_types=1);

namespace App\Site\Application;

use App\Site\Contracts\NavigationTargets;
use App\Site\Domain\SiteSettingsRepository;
use App\Site\Domain\UrlHistoryRepository;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class ResolveUrlRedirect
{
    public function __construct(private UrlHistoryRepository $history, private NavigationTargets $targets, private SiteSettingsRepository $settings, private UrlGeneratorInterface $urls)
    {
    }

    public function __invoke(string $path): ?string
    {
        $entry = $this->history->find($path);
        if (null === $entry) {
            return null;
        }
        $target = $this->targets->find($entry->targetType, $entry->targetId);
        if (null === $target || 'published' !== $target->status || null === $target->url) {
            return null;
        }
        $url = 'page' === $entry->targetType && $entry->targetId === $this->settings->get()?->getHomepageId()
            ? $this->urls->generate('app_home') : $target->url;
        if (!str_starts_with($url, '/') || str_starts_with($url, '//') || preg_match('/[\x00-\x20\x7f\\\\]/', $url)) {
            return null;
        }
        $source = rtrim($this->urls->getContext()->getBaseUrl(), '/').$path;

        return $url === $source ? null : $url;
    }
}
