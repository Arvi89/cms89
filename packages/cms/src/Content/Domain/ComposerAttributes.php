<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Domain;

use Cms89\Cms\Media\Contracts\ExternalEmbed;
use Cms89\Cms\Shared\Error\UserFacingError;

/** Portable composition choices; themes supply their visual treatment. */
final class ComposerAttributes
{
    public static function normalize(string $type, array $attrs): array
    {
        return match ($type) {
            'section' => [
                'tone' => self::choice($attrs, 'tone', ['default', 'subtle', 'accent'], 'default'),
                'width' => self::choice($attrs, 'width', ['content', 'wide'], 'content'),
                'spacing' => self::choice($attrs, 'spacing', ['compact', 'normal', 'spacious'], 'normal'),
            ],
            'columns' => ['layout' => self::choice($attrs, 'layout', ['two', 'three', 'left-wide', 'right-wide'], 'two')],
            'button' => [
                'label' => self::text($attrs, 'label', 120, 'Button', true),
                'href' => self::link($attrs),
                'variant' => self::choice($attrs, 'variant', ['primary', 'secondary'], 'primary'),
                'align' => self::choice($attrs, 'align', ['left', 'center', 'right'], 'left'),
            ],
            'linkCard' => [
                'title' => self::text($attrs, 'title', 160, 'Useful link', true),
                'description' => self::text($attrs, 'description', 500, ''),
                'href' => self::link($attrs),
            ],
            'embed' => [
                'url' => self::embedUrl($attrs),
                'title' => self::text($attrs, 'title', 160, 'Embedded content', true),
            ],
            default => [],
        };
    }

    private static function choice(array $attrs, string $key, array $choices, string $default): string
    {
        $value = array_key_exists($key, $attrs) ? $attrs[$key] : $default;
        if (!is_string($value) || !in_array($value, $choices, true)) {
            throw new UserFacingError('Choose a valid '.$key.' for this content block.');
        }

        return $value;
    }

    private static function text(array $attrs, string $key, int $limit, string $default, bool $required = false): string
    {
        $value = array_key_exists($key, $attrs) ? $attrs[$key] : $default;
        if (!is_string($value) || mb_strlen($value) > $limit || preg_match('/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/u', $value)
            || ($required && '' === trim($value))) {
            throw new UserFacingError('Enter a valid '.$key.' for this content block.');
        }

        return trim($value);
    }

    private static function link(array $attrs): string
    {
        $href = array_key_exists('href', $attrs) ? $attrs['href'] : '/';
        if (!is_string($href) || !Document::safeLink($href)) {
            throw new UserFacingError('Use an http, https, mailto, relative, or anchor link.');
        }

        return $href;
    }

    private static function embedUrl(array $attrs): string
    {
        $url = array_key_exists('url', $attrs) ? $attrs['url'] : '';
        if (!is_string($url) || strlen($url) > 2000) {
            throw new UserFacingError('Paste a supported embed link.');
        }

        return '' === trim($url) ? '' : ExternalEmbed::fromUrl($url)->sourceUrl;
    }
}
