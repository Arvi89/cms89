<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Cms89\Cms\Themes\Contracts\SidebarLanguageDefaults;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\Translation\TranslatorInterface;

#[AutoconfigureTag('app.sidebar_block_type')]
final readonly class CategoriesBlockType implements SidebarBlockType, SidebarLanguageDefaults
{
    public function __construct(#[Autowire(lazy: true)] private ?SiteIdentityProvider $site = null, private ?TranslatorInterface $translator = null)
    {
    }

    public function name(): string
    {
        return 'blog.categories';
    }

    public function label(): string
    {
        return 'Categories';
    }

    public function fields(): array
    {
        return [
            'title' => ['type' => 'text', 'label' => 'Heading', 'maxLength' => 80],
            'showCounts' => ['type' => 'boolean', 'label' => 'Show post counts'],
        ];
    }

    public function defaults(): array
    {
        return $this->defaultsIn($this->site?->language() ?? 'en');
    }

    public function defaultsIn(string $language): array
    {
        return ['title' => $this->say('Categories', $language), 'showCounts' => true];
    }

    public function normalize(array $settings): array
    {
        $settings = SidebarSettings::normalize($settings, $this->defaults());
        if (!is_bool($settings['showCounts'])) {
            throw new UserFacingError('Choose whether to show category counts.');
        }

        return $settings;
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
