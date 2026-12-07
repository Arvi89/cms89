<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\Application;

use Cms89\Cms\Shared\Error\UserFacingError;
use Psr\Log\LoggerInterface;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\LockInterface;

/** @phpstan-type PendingReview array{id: string, hash: string, review: array, expires: int, staged?: bool} */
final readonly class RestoreReviewArchives
{
    private const LIFETIME = 1800;
    private const FILE = '/^([0-9a-f]{32})\.zip$/D';

    public function __construct(
        private SiteBackups $backups,
        private Filesystem $files,
        private LockFactory $locks,
        private ClockInterface $clock,
        private LoggerInterface $logger,
        #[Autowire('%kernel.project_dir%/var/backups_%kernel.environment%/review-uploads')]
        private string $directory,
    ) {
    }

    /** @return PendingReview */
    public function stage(UploadedFile $upload): array
    {
        $id = bin2hex(random_bytes(16));
        $directory = $this->stagingDirectory();
        $this->files->mkdir($directory, 0o700);
        $path = $directory.'/'.$id.'.zip';

        return $this->withLock($id, function () use ($id, $upload, $directory, $path): array {
            try {
                $upload->move($directory, $id.'.zip');
                $this->files->chmod($path, 0o600);
                $review = $this->backups->review($path);
                $hash = hash_file('sha256', $path);
                if (false === $hash) {
                    throw new \RuntimeException('The uploaded archive could not be read.');
                }
                $now = $this->clock->now()->getTimestamp();
                // Moving an UploadedFile can keep the source's old modification time.
                $this->files->touch($path, $now);

                return ['id' => $id, 'hash' => $hash, 'review' => $review, 'expires' => $now + self::LIFETIME, 'staged' => true];
            } catch (\Throwable $error) {
                $this->removeQuietly($path);
                throw $error;
            }
        });
    }

    /**
     * @template T
     *
     * @param PendingReview       $pending
     * @param callable(string): T $action
     *
     * @return T
     */
    public function useArchive(array $pending, callable $action): mixed
    {
        $id = $this->id($pending);

        return $this->withLock($id, function () use ($pending, $id, $action): mixed {
            $path = $this->path($pending, $id);
            if ($pending['expires'] <= $this->clock->now()->getTimestamp() || is_link($path) || !is_file($path)) {
                throw new RestoreReviewUnavailable();
            }
            $hash = @hash_file('sha256', $path);
            if (false === $hash || !hash_equals($pending['hash'], $hash)) {
                throw new RestoreReviewUnavailable();
            }

            return $action($path);
        });
    }

    /** @param PendingReview $pending */
    public function discard(array $pending): void
    {
        try {
            $id = $this->id($pending);
            $this->withLock($id, function () use ($pending, $id): void {
                $this->removeQuietly($this->path($pending, $id));
            });
        } catch (\Exception $error) {
            $this->logger->warning('The staged restore review could not be discarded.', ['exception' => $error]);
        }
    }

    public function prune(): int
    {
        $directory = $this->stagingDirectory();
        if (!is_dir($directory)) {
            return 0;
        }

        $cutoff = $this->clock->now()->getTimestamp() - self::LIFETIME;
        $removed = 0;
        foreach (new \FilesystemIterator($directory) as $file) {
            if (!preg_match(self::FILE, $file->getFilename(), $matches) || !$this->expired($file->getPathname(), $cutoff)) {
                continue;
            }

            $lock = $this->lock($matches[1]);
            if (!$lock->acquire()) {
                continue;
            }
            try {
                if ($this->expired($file->getPathname(), $cutoff) && $this->removeQuietly($file->getPathname())) {
                    ++$removed;
                }
            } finally {
                $lock->release();
            }
        }

        return $removed;
    }

    /** @phpstan-impure */
    private function expired(string $path, int $cutoff): bool
    {
        clearstatcache(true, $path);
        $stat = @lstat($path);

        return false !== $stat && (0o100000 === ($stat['mode'] & 0o170000)) && $stat['mtime'] <= $cutoff;
    }

    /** @param PendingReview $pending */
    private function id(array $pending): string
    {
        $id = $pending['id'];
        if (!preg_match('/^[0-9a-f]{32}$/D', $id)) {
            throw new RestoreReviewUnavailable();
        }

        return $id;
    }

    /** @param PendingReview $pending */
    private function path(array $pending, string $id): string
    {
        // Older sessions can still use the archive they reviewed. Global cleanup never scans that directory.
        return (($pending['staged'] ?? false) ? $this->stagingDirectory() : $this->backups->directory()).'/'.$id.'.zip';
    }

    private function stagingDirectory(): string
    {
        if (is_link($this->directory) || file_exists($this->directory) && !is_dir($this->directory)) {
            throw new \RuntimeException('Restore review storage is not a directory.');
        }

        return $this->directory;
    }

    private function lock(string $id): LockInterface
    {
        // FlockStore keeps its lock files. Use a bounded set shared by archive ID prefix.
        return $this->locks->createLock('cms89.backup-review.'.substr($id, 0, 2), ttl: 3600);
    }

    /**
     * @template T
     *
     * @param callable(): T $action
     *
     * @return T
     */
    private function withLock(string $id, callable $action): mixed
    {
        $lock = $this->lock($id);
        if (!$lock->acquire()) {
            throw new UserFacingError('This archive is already in use. Try again shortly.');
        }
        try {
            return $action();
        } finally {
            $lock->release();
        }
    }

    private function removeQuietly(string $path): bool
    {
        if (is_link($path) || !is_file($path)) {
            return false;
        }
        if (@unlink($path)) {
            return true;
        }
        $this->logger->warning('The staged restore archive could not be removed.');

        return false;
    }
}
