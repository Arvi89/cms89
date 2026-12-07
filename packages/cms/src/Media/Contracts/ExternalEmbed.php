<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

/** A small provider allowlist. Store URLs, never pasted iframe markup or scripts. */
final readonly class ExternalEmbed
{
    private function __construct(public string $sourceUrl, public ?string $embedUrl, public string $provider)
    {
    }

    public static function fromUrl(string $url): self
    {
        $url = trim($url);
        $invalid = static fn (): UserFacingError => new UserFacingError('Use a Google Calendar embed, HelloAsso campaign, OpenStreetMap embed, or Mailchimp signup link.');
        if ('' === $url || strlen($url) > 2000 || preg_match('/[\x00-\x20\x7f\x22\x27\x3c\x3e\\\\]/', $url)) {
            throw $invalid();
        }
        $parts = parse_url($url);
        if (false === $parts || 'https' !== strtolower($parts['scheme'] ?? '') || isset($parts['user']) || isset($parts['pass'])
            || isset($parts['port']) || isset($parts['fragment'])) {
            throw $invalid();
        }
        $host = strtolower($parts['host'] ?? '');
        $path = $parts['path'] ?? '/';
        if (preg_match('~%(?:2f|5c|00|0a|0d)|(?:^|/)\.\.?(/|$)~i', $path)) {
            throw $invalid();
        }
        $query = $parts['query'] ?? '';
        $source = 'https://'.$host.$path.('' !== $query ? '?'.$query : '');
        parse_str($query, $parameters);
        if ('calendar.google.com' === $host && '/calendar/embed' === $path) {
            $sources = [];
            foreach (explode('&', $query) as $pair) {
                [$key, $value] = array_pad(explode('=', $pair, 2), 2, '');
                if ('src' === urldecode($key)) {
                    $sources[] = urldecode($value);
                }
            }
            if ([] !== $sources && count($sources) <= 10 && array_all($sources, static fn (string $value): bool => '' !== trim($value) && strlen($value) <= 300 && !preg_match('/[\x00-\x1f\x7f]/', $value))) {
                return new self($source, $source, 'google-calendar');
            }
        }
        if (in_array($host, ['helloasso.com', 'www.helloasso.com'], true)
            && preg_match('~^(/associations/[a-z0-9][a-z0-9-]*/(?:adhesions|evenements|formulaires|collectes|boutiques)/[a-z0-9][a-z0-9-]*)(/widget(?:-vignette|-bouton|-compteur)?)?/?$~D', $path, $match)) {
            $base = 'https://www.helloasso.com'.$match[1];
            $suffix = $match[2] ?? '/widget';
            $tail = '' !== $query ? '?'.$query : '';

            return new self($base.($match[2] ?? '').$tail, $base.$suffix.$tail, 'helloasso');
        }
        if (in_array($host, ['openstreetmap.org', 'www.openstreetmap.org'], true) && '/export/embed.html' === $path
            && is_string($parameters['bbox'] ?? null) && self::coordinates($parameters['bbox'], 4)
            && (!isset($parameters['marker']) || (is_string($parameters['marker']) && self::coordinates($parameters['marker'], 2)))) {
            return new self($source, $source, 'openstreetmap');
        }
        if (('eepurl.com' === $host && preg_match('~^/[a-zA-Z0-9_-]+/?$~D', $path))
            || (preg_match('/^[a-z0-9-]+(?:\.us[0-9]+)?\.list-manage\.com$/D', $host) && '/subscribe' === rtrim($path, '/') && is_string($parameters['u'] ?? null) && is_string($parameters['id'] ?? null))
            || (in_array($host, ['mailchi.mp', 'www.mailchi.mp'], true) && preg_match('~^/[a-zA-Z0-9_-]+(?:/[a-zA-Z0-9_-]+)?/?$~D', $path))) {
            return new self($source, null, 'mailchimp');
        }

        throw $invalid();
    }

    private static function coordinates(string $value, int $count): bool
    {
        $parts = explode(',', $value);
        if (count($parts) !== $count || !array_all($parts, static fn (string $part): bool => (bool) preg_match('/^-?[0-9]+(?:\.[0-9]+)?$/D', $part))) {
            return false;
        }
        $numbers = array_map(floatval(...), $parts);
        if (2 === $count) {
            return abs($numbers[0]) <= 90 && abs($numbers[1]) <= 180;
        }

        return abs($numbers[0]) <= 180 && abs($numbers[2]) <= 180 && abs($numbers[1]) <= 90 && abs($numbers[3]) <= 90
            && $numbers[0] < $numbers[2] && $numbers[1] < $numbers[3];
    }
}
