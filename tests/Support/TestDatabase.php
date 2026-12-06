<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Doctrine\DBAL\Configuration;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\DriverManager;
use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;

/** Shared HTTP fixtures use only the project's disposable test database. */
final class TestDatabase
{
    public static function reset(EntityManagerInterface $em): void
    {
        $connection = $em->getConnection();
        if ($connection->getDatabasePlatform() instanceof SQLitePlatform) {
            $path = $connection->getParams()['path'] ?? null;
            $directory = realpath(dirname(__DIR__, 2).'/var');
            $expected = false === $directory ? null : $directory.\DIRECTORY_SEPARATOR.'data_test.db';
            $actual = is_string($path) ? realpath($path) : false;
            if (false === $actual && is_string($path) && false !== ($parent = realpath(dirname($path)))) {
                $actual = $parent.\DIRECTORY_SEPARATOR.basename($path);
            }
            if (null === $expected || $actual !== $expected || is_link($path)) {
                throw new \RuntimeException('Refusing to reset anything except the project test database.');
            }
        } elseif (!str_ends_with((string) ($connection->getParams()['dbname'] ?? ''), '_test')) {
            // The test environment appends "_test" to server database names (doctrine.yaml).
            throw new \RuntimeException('Refusing to reset a server database whose name does not end in "_test".');
        }

        $schema = new SchemaTool($em);
        $metadata = $em->getMetadataFactory()->getAllMetadata();
        $schema->dropSchema($metadata);
        $schema->createSchema($metadata);
    }

    /** Opens a throwaway SQLite file without disk syncs, like the shared test database. */
    public static function isolatedSqlite(string $path): Connection
    {
        return DriverManager::getConnection(
            ['driver' => 'pdo_sqlite', 'path' => $path],
            (new Configuration())->setMiddlewares([new UnsyncedSqliteMiddleware()]),
        );
    }
}
