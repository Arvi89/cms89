<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Shared\Error\UserFacingError;

final class SidebarSettings
{
    public static function normalize(array $settings, array $defaults): array
    {
        if (array_diff(array_keys($settings), array_keys($defaults))) {
            throw new UserFacingError('Unsupported sidebar block setting.');
        }
        $settings = array_replace($defaults, $settings);
        foreach (['title', 'placeholder'] as $key) {
            if (!array_key_exists($key, $settings)) {
                continue;
            }
            if (!is_string($settings[$key]) || mb_strlen($settings[$key]) > 80 || preg_match('/[\p{Cc}]/u', $settings[$key])) {
                throw new UserFacingError('Use a sidebar label of at most 80 characters.');
            }
            $settings[$key] = trim($settings[$key]);
        }

        return $settings;
    }
}
