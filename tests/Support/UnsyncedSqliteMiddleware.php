<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Doctrine\Bundle\DoctrineBundle\Attribute\AsMiddleware;
use Doctrine\DBAL\Driver;
use Doctrine\DBAL\Driver\Connection;
use Doctrine\DBAL\Driver\Middleware;
use Doctrine\DBAL\Driver\Middleware\AbstractDriverMiddleware;

/**
 * The SQLite test database is thrown away after each test, so it does not need to survive a crash.
 * Without these settings every statement waits for the disk: the schema reset alone took about a
 * second per test.
 */
#[AsMiddleware]
final class UnsyncedSqliteMiddleware implements Middleware
{
    public function wrap(Driver $driver): Driver
    {
        return new class($driver) extends AbstractDriverMiddleware {
            public function connect(
                #[\SensitiveParameter]
                array $params,
            ): Connection {
                $connection = parent::connect($params);
                $native = $connection->getNativeConnection();
                if ($native instanceof \PDO && 'sqlite' === $native->getAttribute(\PDO::ATTR_DRIVER_NAME)) {
                    $connection->exec('PRAGMA synchronous = OFF');
                    $connection->exec('PRAGMA journal_mode = MEMORY');
                }

                return $connection;
            }
        };
    }
}
