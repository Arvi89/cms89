<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\Contracts;

/** Shared literal matching rules for module-owned search providers. */
final class SearchText
{
    public static function query(string $query): string
    {
        if (!mb_check_encoding($query, 'UTF-8') || preg_match('/[\p{Cc}]/u', $query)) {
            throw new \InvalidArgumentException('Use a search query without control characters.');
        }
        $query = \Normalizer::normalize($query) ?: $query;
        $query = trim(preg_replace('/\s+/u', ' ', $query) ?? '');
        if (mb_strlen($query) > 100) {
            throw new \InvalidArgumentException('Use a search query of at most 100 characters.');
        }

        return $query;
    }

    public static function fold(string $text): string
    {
        return mb_convert_case(preg_replace('/\s+/u', ' ', \Normalizer::normalize($text) ?: $text) ?? '', MB_CASE_FOLD);
    }

    /**
     * The 1-based character position in $text where $needle (already folded) starts when both
     * are compared folded, or 0. The position counts characters of $text itself, so a
     * substring of $text shows the match even when folding collapsed whitespace or changed
     * the number of letters (ß becomes ss) earlier in the text.
     */
    public static function locate(string $text, string $needle): int
    {
        $position = '' === $needle ? false : mb_strpos(self::fold($text), $needle);
        if (false === $position) {
            return 0;
        }
        // Find the first character whose folded prefix reaches past the match start.
        $low = 0;
        $high = mb_strlen($text) - 1;
        while ($low < $high) {
            $middle = intdiv($low + $high, 2);
            if (mb_strlen(self::fold(mb_substr($text, 0, $middle + 1))) > $position) {
                $high = $middle;
            } else {
                $low = $middle + 1;
            }
        }

        return $low + 1;
    }

    public static function excerpt(string $text): string
    {
        $text = trim(preg_replace('/\s+/u', ' ', $text) ?? '');

        return mb_strlen($text) > 240 ? mb_substr($text, 0, 239).'…' : $text;
    }
}
