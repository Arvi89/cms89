<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Sidebar;

final class SidebarSettings
{
    public static function normalize(array $settings, array $defaults): array
    {
        if (array_diff(array_keys($settings), array_keys($defaults))) {
            throw new \DomainException('Unsupported sidebar block setting.');
        }
        $settings = array_replace($defaults, $settings);
        foreach (['title', 'placeholder'] as $key) {
            if (!array_key_exists($key, $settings)) {
                continue;
            }
            if (!is_string($settings[$key]) || mb_strlen($settings[$key]) > 80 || preg_match('/[\p{Cc}]/u', $settings[$key])) {
                throw new \DomainException('Use a sidebar label of at most 80 characters.');
            }
            $settings[$key] = trim($settings[$key]);
        }

        return $settings;
    }
}
