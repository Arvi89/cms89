<?php

declare(strict_types=1);

namespace Cms89\Cms\Shared\Persistence;

/** Turns user text into a LIKE pattern that matches it literally. Write the condition with ESCAPE '!'. */
final class LikePattern
{
    public static function contains(string $text): string
    {
        return '%'.self::escape($text).'%';
    }

    public static function escape(string $text): string
    {
        return str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $text);
    }
}
