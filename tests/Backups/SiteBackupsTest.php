<?php

declare(strict_types=1);

namespace App\Tests\Backups;

use Cms89\Cms\Backups\Application\ArchiveReader;
use Cms89\Cms\Backups\Application\BackupData;
use Cms89\Cms\Backups\Application\SiteBackups;
use Cms89\Cms\Backups\Contracts\BackupReviewChanged;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\InMemoryStore;

final class SiteBackupsTest extends KernelTestCase
{
    public static function failures(): iterable
    {
        yield 'site changed at final check' => [new BackupReviewChanged(), 2];
        yield 'other restore error' => [new \RuntimeException('Restore could not finish.'), 3];
    }

    #[DataProvider('failures')]
    public function testRestoreFailureKeepsPriorRecoveryAndOnlyDiscardsTheUnusedStaleCopy(\Exception $failure, int $archiveCount): void
    {
        $files = new Filesystem();
        $directory = sys_get_temp_dir().'/cms89-backup-test-'.bin2hex(random_bytes(16));
        $data = $this->createMock(BackupData::class);
        $data->method('schema')->willReturn('test');
        $data->method('fingerprint')->willReturn('approved');
        $data->method('export')->willReturnCallback(static fn (callable $write): array => ['content_pages' => $write('content_pages', [])]);
        $data->method('validate')->willReturn(['content_pages' => 0]);
        $data->expects(self::exactly(2))->method('restore')->willReturnOnConsecutiveCalls(null, $this->throwException($failure));
        $backups = new SiteBackups($data, new ArchiveReader($files), $files, new LockFactory(new InMemoryStore()), [], $directory);

        try {
            $archive = $backups->export();
            $priorRecovery = $backups->restore($archive, 'approved');
            try {
                $backups->restore($archive, 'approved');
                self::fail('The final restore check should fail.');
            } catch (\Exception $error) {
                self::assertSame($failure, $error);
            }
            self::assertFileExists($archive);
            self::assertFileExists($priorRecovery);
            self::assertCount($archiveCount, glob($directory.'/*.zip'));
        } finally {
            $files->remove($directory);
        }
    }
}
