<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Application;

use Cms89\Cms\Shared\Error\UserFacingError;

final class PostFeedSettings
{
    public static function normalize(array $settings): array
    {
        $defaults = ['layout' => 'grid', 'cardLayout' => 'theme', 'columns' => 3, 'pageSize' => 9, 'showImage' => true, 'showExcerpt' => true, 'showDate' => true, 'showPagination' => true, 'categoryTabs' => false, 'allCategoriesLabel' => '', 'categoryId' => null, 'tagId' => null];
        if ([] !== array_diff(array_keys($settings), array_keys($defaults))) {
            throw new UserFacingError('Unsupported Blog posts block setting.');
        }
        $settings = [...$defaults, ...$settings];
        if (!in_array($settings['layout'], ['grid', 'list'], true)
            || !in_array($settings['columns'], [2, 3], true)
            || !is_int($settings['pageSize']) || $settings['pageSize'] < 1 || $settings['pageSize'] > 24) {
            throw new UserFacingError('Choose a grid or list, two or three columns, and 1–24 posts to show.');
        }
        if (!in_array($settings['cardLayout'], ['theme', 'equal'], true)) {
            throw new UserFacingError('Choose the theme default or equal cards.');
        }
        foreach (['showImage', 'showExcerpt', 'showDate', 'showPagination', 'categoryTabs'] as $field) {
            if (!is_bool($settings[$field])) {
                throw new UserFacingError('Choose valid Blog posts display options.');
            }
        }

        if (!is_string($settings['allCategoriesLabel']) || mb_strlen($settings['allCategoriesLabel']) > 80 || preg_match('/[\x00-\x1f\x7f]/u', $settings['allCategoriesLabel'])) {
            throw new UserFacingError('The all-categories tab label must be readable and at most 80 characters.');
        }
        $settings['allCategoriesLabel'] = trim($settings['allCategoriesLabel']);

        foreach (['categoryId', 'tagId'] as $field) {
            if (null !== $settings[$field] && (!is_string($settings[$field]) || !preg_match('/^[a-f0-9]{32}$/D', $settings[$field]))) {
                throw new UserFacingError('Choose a valid category or tag filter.');
            }
        }

        return $settings;
    }
}
