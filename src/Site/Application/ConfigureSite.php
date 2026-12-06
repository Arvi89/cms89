<?php

declare(strict_types=1);

namespace App\Site\Application;

use App\Shared\Error\UserFacingError;
use App\Site\Contracts\NavigationTargets;
use App\Site\Contracts\NavigationUrl;
use App\Site\Contracts\SettingsConflict;
use App\Site\Contracts\SiteConfiguration;
use App\Site\Contracts\SiteIdentity;
use App\Site\Contracts\SiteSettingsView;
use App\Site\Domain\MenuTree;
use App\Site\Domain\SiteSettings;
use App\Site\Domain\SiteSettingsRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(SiteConfiguration::class)]
final readonly class ConfigureSite implements SiteConfiguration
{
    public function __construct(private SiteSettingsRepository $settings, private NavigationTargets $targets)
    {
    }

    public function get(): SiteSettingsView
    {
        $settings = $this->settings->get();

        return null === $settings ? new SiteSettingsView(0, null, [], SiteIdentity::defaults()) : $this->view($settings);
    }

    public function save(int $version, ?string $homepageId, array $items): SiteSettingsView
    {
        $current = $this->settings->get();
        if ($version !== ($current?->getVersion() ?? 0)) {
            throw new SettingsConflict();
        }
        if (null !== $homepageId && $homepageId !== $current?->getHomepageId()) {
            $homepage = $this->targets->find('page', $homepageId);
            if (null === $homepage || null === $homepage->url || 'published' !== $homepage->status || !NavigationUrl::isSafe($homepage->url)) {
                throw new UserFacingError('Publish the page before choosing it as your homepage.');
            }
        }
        $items = MenuTree::validate($items);
        $existing = $this->references($current?->getItems() ?? []);
        foreach ($this->references($items) as $key => [$type, $target]) {
            if (!isset($existing[$key]) && null === $this->targets->find($type, $target)) {
                throw new UserFacingError('A menu destination no longer exists. Choose another destination or remove the item.');
            }
        }
        if (null !== $current && $homepageId === $current->getHomepageId() && $items === $current->getItems()) {
            return $this->view($current);
        }
        $settings = $current ?? new SiteSettings();
        $settings->replace($homepageId, $items);
        $this->settings->save($settings);

        return $this->view($settings);
    }

    public function saveIdentity(int $version, array $identity): SiteSettingsView
    {
        $current = $this->settings->get();
        if ($version !== ($current?->getVersion() ?? 0)) {
            throw new SettingsConflict();
        }
        $identity = SiteIdentity::normalize($identity);
        if (null !== $current && $identity === $current->getIdentity()) {
            return $this->view($current);
        }
        $settings = $current ?? new SiteSettings();
        $settings->replaceIdentity($identity);
        $this->settings->save($settings);

        return $this->view($settings);
    }

    /** @param list<array<string, mixed>> $items
     * @return array<string, array{string, string}>
     */
    private function references(array $items): array
    {
        $result = [];
        foreach ($items as $item) {
            if (!in_array($item['type'], ['url', 'group'], true)) {
                $result[$item['type']."\0".$item['target']] = [$item['type'], $item['target']];
            }
            $result += $this->references($item['children']);
        }

        return $result;
    }

    private function view(SiteSettings $settings): SiteSettingsView
    {
        return new SiteSettingsView($settings->getVersion(), $settings->getHomepageId(), $settings->getItems(), $settings->getIdentity());
    }
}
