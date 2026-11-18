<?php

declare(strict_types=1);

namespace App\Search\Contracts;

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

    public static function excerpt(string $text): string
    {
        $text = trim(preg_replace('/\s+/u', ' ', $text) ?? '');

        return mb_strlen($text) > 240 ? mb_substr($text, 0, 239).'…' : $text;
    }
}
