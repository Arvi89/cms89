<?php

declare(strict_types=1);

namespace App\Tests\Backups;

use App\Backups\Application\ArchiveReader;
use App\Backups\Application\SiteBackups;
use App\Backups\Infrastructure\DoctrineBackupData;
use App\Backups\UI\Console\BackupCommand;
use App\Backups\UI\Console\InspectBackupCommand;
use App\Backups\UI\Console\RestoreBackupCommand;
use Doctrine\DBAL\DriverManager;
use Doctrine\ORM\EntityManager;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Console\Input\ArrayInput;
use Symfony\Component\Console\Output\BufferedOutput;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\InMemoryStore;

final class LargeBackupTest extends KernelTestCase
{
    public function testWebRestoreCanRecoverALargeDestinationAndTheCliCanRestoreItsRecoveryCopy(): void
    {
        self::bootKernel();
        $db = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
        $em = new EntityManager($db, self::getContainer()->get(EntityManagerInterface::class)->getConfiguration());
        (new SchemaTool($em))->createSchema($em->getMetadataFactory()->getAllMetadata());
        $files = new Filesystem();
        $directory = sys_get_temp_dir().'/cms89-large-backup-'.bin2hex(random_bytes(8));
        $backups = new SiteBackups(new DoctrineBackupData($em), new ArchiveReader($files), $files, new LockFactory(new InMemoryStore()), [], $directory);
        $output = new BufferedOutput();
        $io = new SymfonyStyle(new ArrayInput([]), $output);
        try {
            $small = $directory.'/small.zip';
            self::assertSame(0, (new BackupCommand($backups, $files))($io, $small));
            $snapshot = json_encode(['title' => 'Test post', 'text' => str_repeat('x', 262144)], JSON_THROW_ON_ERROR);
            $db->transactional(static function () use ($db, $snapshot): void {
                for ($i = 1; $i <= 201; ++$i) {
                    $db->insert('history_revisions', [
                        'id' => bin2hex(random_bytes(16)), 'content_id' => str_repeat('a', 32), 'type' => 'post',
                        'content_version' => $i, 'snapshot' => $snapshot, 'status' => 'draft', 'created_at' => '2026-01-01 00:00:00',
                    ]);
                }
            });

            $smallReview = $backups->review($small);
            $recovery = $backups->restore($small, $smallReview['fingerprint']);
            self::assertSame(0, (int) $db->fetchOne('SELECT COUNT(*) FROM history_revisions'));
            $zip = new \ZipArchive();
            $zip->open($recovery);
            self::assertGreaterThan(50 * 1024 * 1024, $zip->statName('tables/history_revisions.ndjson')['size']);
            $zip->close();

            try {
                $backups->review($recovery);
                self::fail('Uploaded archives must still respect the web expansion limits.');
            } catch (\DomainException $e) {
                self::assertStringContainsString('size or compression limits', $e->getMessage());
            }
            self::assertSame(0, (new InspectBackupCommand($backups))($io, $recovery), $output->fetch());
            self::assertSame(0, (new RestoreBackupCommand($backups))($io, $recovery, force: true), $output->fetch());
            self::assertSame(201, (int) $db->fetchOne('SELECT COUNT(*) FROM history_revisions'));
            self::assertSame($snapshot, $db->fetchOne('SELECT snapshot FROM history_revisions LIMIT 1'));
        } finally {
            $db->close();
            $files->remove($directory);
        }
    }
}
