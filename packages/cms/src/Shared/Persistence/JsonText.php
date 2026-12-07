<?php

declare(strict_types=1);

namespace Cms89\Cms\Shared\Persistence;

use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use Doctrine\DBAL\Platforms\AbstractPlatform;

/**
 * A JSON column as text, for hand-written SQL that compares or searches JSON values.
 * PostgreSQL's json type has no = or LIKE operator, so these go through the text form.
 */
final class JsonText
{
    public static function of(AbstractPlatform $platform, string $column): string
    {
        return 'CAST('.$column.' AS '.($platform instanceof AbstractMySQLPlatform ? 'CHAR' : 'TEXT').')';
    }
}
