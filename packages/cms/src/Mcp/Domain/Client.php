<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Domain;

/**
 * An AI app that registered itself to sign people in (OAuth dynamic client registration).
 * Anyone can register one, so its name is only a claim: the sign-in page also shows where it returns.
 */
final class Client
{
    private const array LOOPBACK = ['localhost', '127.0.0.1', '[::1]'];
    private const array UNSAFE_SCHEMES = ['javascript', 'data', 'file', 'vbscript', 'blob', 'about', 'ftp', 'ws', 'wss'];

    public private(set) string $id;
    public private(set) ?\DateTimeImmutable $authorizedAt = null;

    /** @param list<string> $redirectUris */
    public function __construct(
        public private(set) string $name,
        public private(set) array $redirectUris,
        public private(set) \DateTimeImmutable $createdAt,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }

    /**
     * Web apps return over HTTPS, desktop apps to a loopback address or their own URL scheme.
     */
    public static function acceptsRedirect(string $uri): bool
    {
        $parts = parse_url($uri);
        if (false === $parts || !isset($parts['scheme']) || isset($parts['fragment']) || isset($parts['user']) || isset($parts['pass']) || strlen($uri) > 2000 || preg_match('/[\x00-\x20\x7f]/', $uri)) {
            return false;
        }
        $scheme = strtolower($parts['scheme']);

        return match ($scheme) {
            'https' => isset($parts['host']) && '' !== $parts['host'],
            'http' => in_array(strtolower($parts['host'] ?? ''), self::LOOPBACK, true),
            default => 1 === preg_match('/^[a-z][a-z0-9+.-]*$/D', $scheme) && !in_array($scheme, self::UNSAFE_SCHEMES, true),
        };
    }

    /** Exact match, except that a loopback address may use any port (RFC 8252, section 7.3): desktop apps pick a free one each time. */
    public function redirectsTo(string $uri): bool
    {
        if (in_array($uri, $this->redirectUris, true)) {
            return true;
        }
        $wanted = self::loopback($uri);

        return null !== $wanted && in_array($wanted, array_map(self::loopback(...), $this->redirectUris), true);
    }

    public function authorize(\DateTimeImmutable $at): void
    {
        $this->authorizedAt = $at;
    }

    private static function loopback(string $uri): ?string
    {
        $parts = parse_url($uri);
        if (false === $parts || 'http' !== strtolower($parts['scheme'] ?? '') || !in_array(strtolower($parts['host'] ?? ''), self::LOOPBACK, true)) {
            return null;
        }

        return strtolower($parts['host']).($parts['path'] ?? '').(isset($parts['query']) ? '?'.$parts['query'] : '');
    }
}
