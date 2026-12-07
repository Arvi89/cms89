<?php

declare(strict_types=1);

namespace App\Tests\Backups;

use Cms89\Cms\Backups\Application\ArchiveReader;
use Cms89\Cms\Backups\Application\SiteBackups;
use Cms89\Cms\Backups\Infrastructure\DoctrineBackupData;
use Cms89\Cms\Backups\UI\Console\BackupCommand;
use Cms89\Cms\Backups\UI\Console\InspectBackupCommand;
use Cms89\Cms\Backups\UI\Console\RestoreBackupCommand;
use Cms89\Cms\Blog\Domain\Post;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Infrastructure\Media\PageMediaReferences;
use Cms89\Cms\Content\Infrastructure\Persistence\DoctrinePageRepository;
use Cms89\Cms\History\Infrastructure\Persistence\DoctrineRevisionRecorder;
use Cms89\Cms\Shared\Error\UserFacingError;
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
    public function testBackupExportAndRestoreExcludeLegacyOrphansButKeepMatchingRevisions(): void
    {
        self::bootKernel();
        $db = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
        $em = new EntityManager($db, self::getContainer()->get(EntityManagerInterface::class)->getConfiguration());
        (new SchemaTool($em))->createSchema($em->getMetadataFactory()->getAllMetadata());
        try {
            $page = new Page('Page', 'page', 'A page');
            $postId = str_repeat('b', 32);
            $em->persist($page);
            $em->persist(new Post($postId, 'Post', 'post', [], 'A post'));
            $em->flush();

            $history = new DoctrineRevisionRecorder($db);
            $history->capture('page', $page->getId(), 1, ['title' => 'Keep page']);
            $history->capture('post', $postId, 1, ['title' => 'Keep post']);
            $history->capture('page', $postId, 1, ['title' => 'Removed page with a matching post ID']);
            $history->capture('post', $page->getId(), 1, ['title' => 'Removed post with a matching page ID']);
            $history->capture('other', $postId, 1, ['title' => 'Keep another revision type']);
            $backups = new DoctrineBackupData($em);
            $export = $backups->export(static fn (string $table, iterable $rows): array => iterator_to_array($rows, false));
            $titles = array_map(static fn (array $row): string => json_decode($row['snapshot'], true, flags: JSON_THROW_ON_ERROR)['title'], $export['history_revisions']);
            self::assertEqualsCanonicalizing(['Keep page', 'Keep post', 'Keep another revision type'], $titles);

            $legacyArchive = $export;
            $legacyArchive['history_revisions'] = $db->fetchAllAssociative('SELECT * FROM history_revisions');
            self::assertSame(5, $backups->validate($legacyArchive)['history_revisions']);
            $backups->restore($legacyArchive, $backups->fingerprint());
            self::assertSame(3, (int) $db->fetchOne('SELECT COUNT(*) FROM history_revisions'));
            self::assertSame($export['history_revisions'], $backups->export(static fn (string $table, iterable $rows): array => iterator_to_array($rows, false))['history_revisions']);

            $pages = new DoctrinePageRepository($em, new PageMediaReferences($db), history: $history);
            $pages->save(new Page('New page', 'new-page', 'New draft text', $postId));
            $snapshot = $db->fetchOne('SELECT snapshot FROM history_revisions WHERE type = ? AND content_id = ? AND content_version = 1', ['page', $postId]);
            self::assertSame('New page', json_decode($snapshot, true, flags: JSON_THROW_ON_ERROR)['title']);
        } finally {
            $db->close();
        }
    }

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
            $postId = str_repeat('a', 32);
            $em->persist(new Post($postId, 'Test post', 'test-post', [], 'Test story'));
            $em->flush();
            $snapshot = json_encode(['title' => 'Test post', 'text' => str_repeat('x', 262144)], JSON_THROW_ON_ERROR);
            $db->transactional(static function () use ($db, $snapshot, $postId): void {
                for ($i = 1; $i <= 201; ++$i) {
                    $db->insert('history_revisions', [
                        'id' => bin2hex(random_bytes(16)), 'content_id' => $postId, 'type' => 'post',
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
            } catch (UserFacingError $e) {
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
