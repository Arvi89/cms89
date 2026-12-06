<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;

trait UsesIsolatedAiDatabase
{
    private string $aiDatabase;
    private array $aiDatabaseEnvironment;

    private function useIsolatedAiDatabase(): void
    {
        $database = tempnam(sys_get_temp_dir(), 'cms89-ai-test-');
        if (false === $database) {
            throw new \RuntimeException('Cannot create an isolated SQLite fixture.');
        }

        $this->aiDatabase = $database;
        $this->aiDatabaseEnvironment = [$_SERVER['DATABASE_URL'] ?? null, $_ENV['DATABASE_URL'] ?? null];
        $_SERVER['DATABASE_URL'] = $_ENV['DATABASE_URL'] = 'sqlite:///'.$database;
    }

    private function createIsolatedAiSchema(EntityManagerInterface $em): void
    {
        if (($em->getConnection()->getParams()['path'] ?? null) !== $this->aiDatabase) {
            throw new \RuntimeException('Refusing to initialize a database outside the isolated AI fixture.');
        }
        (new SchemaTool($em))->createSchema($em->getMetadataFactory()->getAllMetadata());
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        if (!isset($this->aiDatabase)) {
            return;
        }

        unlink($this->aiDatabase);
        [$server, $env] = $this->aiDatabaseEnvironment;
        unset($_SERVER['DATABASE_URL'], $_ENV['DATABASE_URL']);
        if (null !== $server) {
            $_SERVER['DATABASE_URL'] = $server;
        }
        if (null !== $env) {
            $_ENV['DATABASE_URL'] = $env;
        }
    }
}
