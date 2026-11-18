<?php

declare(strict_types=1);

namespace App\Publishing\Application;

use App\Publishing\Contracts\PublicationDraft;
use App\Publishing\Contracts\PublicationWorkflow;
use App\Publishing\Domain\DraftPreview;
use App\Publishing\Domain\PublicationRepository;
use App\Publishing\Domain\ScheduledPublication;
use Psr\Log\LoggerInterface;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(PublicationWorkflow::class)]
final class ManagePublications implements PublicationWorkflow
{
    private ?string $executing = null;

    public function __construct(private readonly PublicationSources $sources, private readonly PublicationRepository $records, private readonly ClockInterface $clock, private readonly LockFactory $locks, private readonly LoggerInterface $logger)
    {
    }

    public function state(string $type, string $id): array
    {
        $schedule = $this->records->schedule($type, $id);
        $preview = $this->records->preview($type, $id);

        return [
            'schedule' => null === $schedule ? null : ['at' => $schedule->scheduledAt->format(DATE_ATOM), 'status' => $schedule->status, 'version' => $schedule->sourceVersion, 'title' => $schedule->title, 'error' => $schedule->error],
            'preview' => null === $preview || $preview->expiresAt <= $this->clock->now() ? null : ['id' => $preview->id, 'expiresAt' => $preview->expiresAt->format(DATE_ATOM), 'version' => $preview->sourceVersion],
        ];
    }

    private function draft(string $type, string $id, int $version): PublicationDraft
    {
        $draft = $this->sources->get($type)->draft($id);
        if ($draft->version !== $version) {
            throw new \DomainException('The saved draft changed. Reload it before scheduling or sharing.');
        }

        return $draft;
    }

    public function schedule(string $type, string $id, int $version, \DateTimeImmutable $at): array
    {
        if ($at <= $this->clock->now()) {
            throw new \DomainException('Choose a publication time in the future.');
        }
        $draft = $this->draft($type, $id, $version);
        $this->locked($type, $id, function () use ($type, $id, $at, $draft): void {
            $item = $this->records->schedule($type, $id) ?? new ScheduledPublication($type, $id, $draft->title, $draft->version, $draft->snapshot, $at);
            $item->title = $draft->title;
            $item->sourceVersion = $draft->version;
            $item->snapshot = $draft->snapshot;
            $item->scheduledAt = $at;
            $item->status = 'scheduled';
            $item->error = null;
            $this->records->saveSchedule($item);
        });

        return $this->state($type, $id);
    }

    public function cancel(string $type, string $id): void
    {
        $this->locked($type, $id, function () use ($type, $id): void {if ($item = $this->records->schedule($type, $id)) {$this->records->removeSchedule($item); }});
    }

    public function share(string $type, string $id, int $version, int $days = 7): array
    {
        if ($days < 1 || $days > 30) {
            throw new \DomainException('Preview links can last from one to thirty days.');
        }
        $draft = $this->draft($type, $id, $version);
        $this->locked($type, $id, function () use ($type, $id, $draft, $days): void {
            if ($old = $this->records->preview($type, $id)) {
                $this->records->removePreview($old);
            }
            $this->records->savePreview(new DraftPreview($type, $id, $draft->title, $draft->version, $draft->snapshot, $this->clock->now()->modify('+'.$days.' days')));
        });

        return $this->state($type, $id);
    }

    public function revoke(string $type, string $id): void
    {
        $this->locked($type, $id, function () use ($type, $id): void {
            if ($item = $this->records->preview($type, $id)) {
                $this->records->removePreview($item);
            }
        });
    }

    public function changed(string $type, string $id): void
    {
        if ($this->executing === $type.':'.$id) {
            return;
        }
        if ($item = $this->records->schedule($type, $id)) {
            $this->records->removeSchedule($item);
        }
        if ($item = $this->records->preview($type, $id)) {
            $this->records->removePreview($item);
        }
    }

    public function publishDue(): array
    {
        $result = ['published' => 0, 'failed' => 0];
        foreach ($this->records->due($this->clock->now()) as $row) {
            $type = $row['contentType'];
            $id = $row['contentId'];
            $lock = $this->locks->createLock('publishing.'.$type.'.'.$id, 300);
            if (!$lock->acquire()) {
                continue;
            }
            try {
                $published = $this->records->transaction(function () use ($type, $id): bool {
                    $schedule = $this->records->schedule($type, $id);
                    if (null === $schedule || 'scheduled' !== $schedule->status || $schedule->scheduledAt > $this->clock->now()) {
                        return false;
                    }
                    $schedule->status = 'processing';
                    $this->records->saveSchedule($schedule);
                    $this->executing = $type.':'.$id;
                    try {
                        $this->sources->get($type)->publish($id, $schedule->snapshot, $schedule->scheduledAt);
                    } finally {
                        $this->executing = null;
                    }
                    if ($preview = $this->records->preview($type, $id)) {
                        $this->records->removePreview($preview);
                    }
                    $this->records->removeSchedule($schedule);

                    return true;
                });
                if ($published) {
                    ++$result['published'];
                }
            } catch (\Throwable $error) {
                $this->logger->error('Scheduled publication failed.', ['type' => $type, 'id' => $id, 'exception' => $error]);
                $this->records->failed($type, $id, $error instanceof \DomainException ? $error->getMessage() : 'Publication could not finish. Check the saved content and schedule it again.');
                ++$result['failed'];
            } finally {
                $lock->release();
            }
        }

        return $result;
    }

    private function locked(string $type, string $id, callable $action): void
    {
        $lock = $this->locks->createLock('publishing.'.$type.'.'.$id, 300);
        if (!$lock->acquire()) {
            throw new \DomainException('This publication is being updated. Try again in a moment.');
        }
        try {
            $this->records->transaction($action);
        } finally {
            $lock->release();
        }
    }
}
