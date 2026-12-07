<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

/** Portable page metadata; themes decide whether stored region choices are available. */
final class SidebarPreference
{
    public static function normalize(array $choice): array
    {
        if (!array_key_exists('areas', $choice)) {
            return self::single($choice);
        }
        if (['areas'] !== array_keys($choice) || !is_array($choice['areas'])
            || ([] !== $choice['areas'] && array_is_list($choice['areas'])) || count($choice['areas']) > 8) {
            throw new UserFacingError('Choose valid page sidebar regions.');
        }
        $areas = [];
        foreach ($choice['areas'] as $area => $value) {
            if (!is_string($area) || !preg_match('/^[a-z][a-zA-Z0-9]{0,39}$/D', $area) || !is_array($value)) {
                throw new UserFacingError('Choose valid page sidebar regions.');
            }
            $value = self::single($value);
            if ([] === $value) {
                continue;
            }
            if ($value['area'] !== $area) {
                throw new UserFacingError('A sidebar choice must belong to its region.');
            }
            $areas[$area] = $value;
        }
        ksort($areas);

        return [] === $areas ? [] : ['areas' => $areas];
    }

    /** Resolve the legacy single preference and the region map into one bounded map. */
    public static function areas(array $choice): array
    {
        $choice = self::normalize($choice);

        return [] === $choice ? [] : ($choice['areas'] ?? [$choice['area'] => $choice]);
    }

    private static function single(array $choice): array
    {
        if ([] === $choice || ['mode' => 'default'] === $choice) {
            return [];
        }
        $mode = $choice['mode'] ?? null;
        $allowed = 'variation' === $mode ? ['mode', 'theme', 'area', 'variationId'] : ['mode', 'theme', 'area'];
        if (!in_array($mode, ['none', 'variation'], true)
            || [] !== array_diff(array_keys($choice), $allowed)
            || !is_string($choice['theme'] ?? null) || strlen($choice['theme']) > 40
            || !preg_match('/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/D', $choice['theme'])
            || !is_string($choice['area'] ?? null) || !preg_match('/^[a-z][a-zA-Z0-9]{0,39}$/D', $choice['area'])
            || ('variation' === $mode && (!is_string($choice['variationId'] ?? null) || !preg_match('/^[a-f0-9]{32}$/D', $choice['variationId'])))) {
            throw new UserFacingError('Choose a valid page sidebar preference.');
        }
        $normalized = ['mode' => $mode, 'theme' => $choice['theme'], 'area' => $choice['area']];
        if ('variation' === $mode) {
            $normalized['variationId'] = $choice['variationId'];
        }

        return $normalized;
    }
}
