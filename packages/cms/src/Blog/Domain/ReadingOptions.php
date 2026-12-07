<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class ReadingOptions
{
    public static function normalize(array $options): array
    {
        if (array_diff(array_keys($options), ['seriesId', 'showToc']) || !is_bool($options['showToc'] ?? false)) {
            throw new UserFacingError('Choose valid reading options.');
        }
        $id = $options['seriesId'] ?? null;
        if (null !== $id && (!is_string($id) || !preg_match('/^[a-f0-9]{32}$/D', $id))) {
            throw new UserFacingError('Choose a valid series.');
        }

        return ['seriesId' => $id, 'showToc' => $options['showToc'] ?? false];
    }
}
