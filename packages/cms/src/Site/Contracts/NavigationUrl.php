<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

final class NavigationUrl
{
    public static function isSafe(string $url): bool
    {
        if ('' === $url || mb_strlen($url) > 2000 || preg_match('/[\x00-\x20\x7f\\\\]/u', $url)) {
            return false;
        }
        if (preg_match('/[\x00-\x1f\x7f\\\\]/u', rawurldecode($url))) {
            return false;
        }
        if (str_starts_with($url, '#')) {
            return true;
        }
        if (str_starts_with($url, '/')) {
            return !str_starts_with($url, '//');
        }
        $parts = parse_url($url);

        return false !== $parts && isset($parts['host'], $parts['scheme'])
            && in_array(strtolower($parts['scheme']), ['http', 'https'], true)
            && !isset($parts['user']) && !isset($parts['pass'])
            && false !== filter_var($url, FILTER_VALIDATE_URL);
    }
}
