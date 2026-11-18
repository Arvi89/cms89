<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;

/** Shared HTTP fixtures use only the project's disposable test database. */
final class TestDatabase
{
    public static function reset(EntityManagerInterface $em): void
    {
        $path = $em->getConnection()->getParams()['path'] ?? null;
        $directory = realpath(dirname(__DIR__, 2).'/var');
        $expected = false === $directory ? null : $directory.\DIRECTORY_SEPARATOR.'data_test.db';
        $actual = is_string($path) ? realpath($path) : false;
        if (false === $actual && is_string($path) && false !== ($parent = realpath(dirname($path)))) {
            $actual = $parent.\DIRECTORY_SEPARATOR.basename($path);
        }
        if (null === $expected || $actual !== $expected || is_link($path)) {
            throw new \RuntimeException('Refusing to reset anything except the project test database.');
        }

        $schema = new SchemaTool($em);
        $metadata = $em->getMetadataFactory()->getAllMetadata();
        $schema->dropSchema($metadata);
        $schema->createSchema($metadata);
    }
}
