<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final readonly class UrlHistory
{
    public function __construct(
        public string $path,
        public string $targetType,
        public string $targetId,
        public \DateTimeImmutable $recordedAt = new \DateTimeImmutable(),
    ) {
        if (!self::validPath($path) || !preg_match('/^[a-z][a-z0-9_-]{0,49}$/D', $targetType)
            || !preg_match('/^[a-f0-9]{32}$/D', $targetId)) {
            throw new UserFacingError('Choose a valid published URL and content target.');
        }
    }

    public static function validPath(string $path): bool
    {
        return strlen($path) <= 255 && (bool) preg_match('~^/(?:blog/)?[a-z0-9]+(?:-[a-z0-9]+)*$~D', $path);
    }
}
