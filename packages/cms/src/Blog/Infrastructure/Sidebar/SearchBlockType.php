<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Cms89\Cms\Themes\Contracts\SidebarLanguageDefaults;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\Translation\TranslatorInterface;

#[AutoconfigureTag('app.sidebar_block_type')]
final readonly class SearchBlockType implements SidebarBlockType, SidebarLanguageDefaults
{
    public function __construct(#[Autowire(lazy: true)] private ?SiteIdentityProvider $site = null, private ?TranslatorInterface $translator = null)
    {
    }

    public function name(): string
    {
        return 'blog.search';
    }

    public function label(): string
    {
        return 'Post search';
    }

    public function fields(): array
    {
        return [
            'title' => ['type' => 'text', 'label' => 'Heading', 'maxLength' => 80],
            'placeholder' => ['type' => 'text', 'label' => 'Placeholder', 'maxLength' => 80],
        ];
    }

    public function defaults(): array
    {
        return $this->defaultsIn($this->site?->language() ?? 'en');
    }

    public function defaultsIn(string $language): array
    {
        return ['title' => $this->say('Search posts', $language), 'placeholder' => $this->say('Search posts…', $language)];
    }

    public function normalize(array $settings): array
    {
        return SidebarSettings::normalize($settings, $this->defaults());
    }

    public function imageIds(array $settings): array
    {
        return [];
    }

    private function say(string $text, string $language): string
    {
        return $this->translator?->trans($text, domain: 'site_blog', locale: $language) ?? $text;
    }
}
