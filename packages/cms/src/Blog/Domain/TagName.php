<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class TagName
{
    public static function normalize(string $name): string
    {
        $name = \Normalizer::normalize($name) ?: $name;
        $name = trim(preg_replace('/\s+/u', ' ', $name) ?? '');
        if ('' === $name || mb_strlen($name) > 100 || preg_match('/[\p{Cc}]/u', $name)) {
            throw new UserFacingError('Use a tag name between 1 and 100 characters.');
        }

        return $name;
    }

    public static function key(string $name): string
    {
        $name = \Normalizer::normalize($name) ?: $name;

        return mb_convert_case(trim(preg_replace('/\s+/u', ' ', $name) ?? ''), MB_CASE_FOLD);
    }
}
