<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\Infrastructure\Sidebar;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_type')]
final readonly class SiteSearchBlockType implements SidebarBlockType
{
    public function name(): string
    {
        return 'site.search';
    }

    public function label(): string
    {
        return 'Site search';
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
        return ['title' => 'Search the site', 'placeholder' => 'Search pages and posts…'];
    }

    public function normalize(array $settings): array
    {
        if ([] !== array_diff(array_keys($settings), ['title', 'placeholder'])) {
            throw new UserFacingError('Unsupported site search setting.');
        }
        $settings = array_replace($this->defaults(), $settings);
        foreach ($settings as &$value) {
            if (!is_string($value) || mb_strlen($value) > 80 || preg_match('/[\p{Cc}]/u', $value)) {
                throw new UserFacingError('Use a heading and placeholder of at most 80 readable characters.');
            }
            $value = trim($value);
        }
        unset($value);

        return $settings;
    }

    public function imageIds(array $settings): array
    {
        return [];
    }
}
