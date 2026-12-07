<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\NavigationUrl;

final class MenuTree
{
    public const MAX_DEPTH = 3;
    public const MAX_ITEMS = 100;

    /** @param array<mixed> $items
     * @return list<array<string, mixed>>
     */
    public static function validate(array $items): array
    {
        $seen = [];
        $count = 0;

        return self::level($items, 1, $seen, $count);
    }

    /** @param array<mixed> $items
     * @param array<string, true> $seen
     *
     * @return list<array<string, mixed>>
     */
    private static function level(array $items, int $depth, array &$seen, int &$count): array
    {
        if (!array_is_list($items)) {
            throw new UserFacingError('Menu items must be a list.');
        }
        if ([] !== $items && $depth > self::MAX_DEPTH) {
            throw new UserFacingError('Menus support up to three levels.');
        }
        $result = [];
        foreach ($items as $item) {
            if (++$count > self::MAX_ITEMS) {
                throw new UserFacingError('A menu can contain up to 100 items.');
            }
            if (!is_array($item) || array_diff(array_keys($item), ['id', 'type', 'target', 'label', 'children', 'breadcrumbOnly'])
                || !array_key_exists('target', $item)
                || !is_string($item['id'] ?? null) || !preg_match('/^[a-f0-9]{32}$/D', $item['id'])
                || !is_string($item['type'] ?? null) || !preg_match('/^[a-z][a-z0-9_-]{0,49}$/D', $item['type'])
                || !is_string($item['label'] ?? null) || !is_array($item['children'] ?? null)
                || (array_key_exists('breadcrumbOnly', $item) && !is_bool($item['breadcrumbOnly']))) {
                throw new UserFacingError('Choose a valid label and destination for every menu item.');
            }
            if (isset($seen[$item['id']])) {
                throw new UserFacingError('Every menu item must have a unique identifier.');
            }
            $seen[$item['id']] = true;
            $label = trim($item['label']);
            if ('' === $label || mb_strlen($label) > 100 || preg_match('/[\x00-\x1f\x7f]/u', $label)) {
                throw new UserFacingError('Menu labels must contain 1 to 100 readable characters.');
            }
            if ('group' === $item['type']) {
                if (null !== $item['target']) {
                    throw new UserFacingError('A menu group cannot have a destination.');
                }
            } elseif (!is_string($item['target']) || '' === $item['target']) {
                throw new UserFacingError('Choose a destination for every link.');
            } elseif ('url' === $item['type']) {
                if (!NavigationUrl::isSafe($item['target'])) {
                    throw new UserFacingError('Use an HTTP(S) URL, a local path starting with /, or a #section link.');
                }
            } elseif (mb_strlen($item['target']) > 200 || preg_match('/[\x00-\x20\x7f]/u', $item['target'])) {
                throw new UserFacingError('Invalid menu destination.');
            }
            $result[] = [
                'id' => $item['id'], 'type' => $item['type'], 'target' => $item['target'],
                'label' => $label, 'children' => self::level($item['children'], $depth + 1, $seen, $count),
                ...(($item['breadcrumbOnly'] ?? false) ? ['breadcrumbOnly' => true] : []),
            ];
        }

        return $result;
    }
}
