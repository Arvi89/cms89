<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

/** A provider URL is data: embedded HTML and arbitrary remote hosts are never accepted. */
final readonly class ExternalVideo
{
    private function __construct(
        public string $sourceUrl,
        public string $embedUrl,
        public string $provider,
    ) {
    }

    public function id(): string
    {
        return hash('sha256', $this->sourceUrl).'.vid';
    }

    public static function fromUrl(string $url): self
    {
        $url = trim($url);
        if ('' === $url || strlen($url) > 2048 || preg_match('/[\x00-\x20\x7f\\\\]/', $url)) {
            throw new UserFacingError('Paste a YouTube or Vimeo video link.');
        }
        if (!preg_match('~^[a-z][a-z0-9+.-]*://~i', $url)) {
            $url = 'https://'.$url;
        }
        $parts = parse_url($url);
        if (false === $parts || !in_array(strtolower($parts['scheme'] ?? ''), ['https', 'http'], true)
            || isset($parts['user']) || isset($parts['pass']) || isset($parts['port'])) {
            throw new UserFacingError('Paste a YouTube or Vimeo video link.');
        }
        $host = strtolower($parts['host'] ?? '');
        $path = $parts['path'] ?? '/';
        parse_str($parts['query'] ?? '', $query);
        if (in_array($host, ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com', 'youtu.be', 'www.youtu.be'], true)) {
            $id = match (true) {
                in_array($host, ['youtu.be', 'www.youtu.be'], true) && preg_match('~^/([A-Za-z0-9_-]{11})/?$~D', $path, $matches) => $matches[1],
                '/watch' === $path && is_string($query['v'] ?? null) => $query['v'],
                (bool) preg_match('~^/(?:embed|shorts|live)/([A-Za-z0-9_-]{11})/?$~D', $path, $matches) => $matches[1],
                default => '',
            };
            if (preg_match('/^[A-Za-z0-9_-]{11}$/D', $id)) {
                return new self('https://www.youtube.com/watch?v='.$id, 'https://www.youtube-nocookie.com/embed/'.$id, 'youtube');
            }
        }
        if (in_array($host, ['vimeo.com', 'www.vimeo.com', 'player.vimeo.com'], true)
            && preg_match('~^/(?:video/)?([1-9][0-9]{0,11})(?:/([a-fA-F0-9]{6,32}))?/?$~D', $path, $matches)) {
            $id = $matches[1];
            $hash = $matches[2] ?? ($query['h'] ?? null);
            if (null !== $hash && (!is_string($hash) || !preg_match('/^[a-fA-F0-9]{6,32}$/D', $hash))) {
                throw new UserFacingError('Paste a valid Vimeo public or unlisted video link.');
            }
            $hash = null === $hash ? null : strtolower($hash);

            return new self(
                'https://vimeo.com/'.$id.(null === $hash ? '' : '/'.$hash),
                'https://player.vimeo.com/video/'.$id.(null === $hash ? '' : '?h='.$hash),
                'vimeo',
            );
        }

        throw new UserFacingError('Paste a YouTube or Vimeo video link. Other video providers are not supported yet.');
    }
}
