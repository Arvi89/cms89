<?php

declare(strict_types=1);

namespace App\Publishing\Domain;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'publishing_schedules')]
#[ORM\UniqueConstraint(name: 'publishing_content_schedule', columns: ['content_type', 'content_id'])]
#[ORM\Index(name: 'publishing_due', columns: ['status', 'scheduled_at'])]
final class ScheduledPublication
{
    #[ORM\Id, ORM\Column(length: 32)]
    public string $id;
    #[ORM\Version, ORM\Column(type: 'integer')]
    public int $version = 1;
    #[ORM\Column(length: 20)]
    public string $status = 'scheduled';
    #[ORM\Column(type: 'text', nullable: true)]
    public ?string $error = null;

    public function __construct(
        #[ORM\Column(length: 20)] public string $contentType,
        #[ORM\Column(length: 32)] public string $contentId,
        #[ORM\Column(length: 200)] public string $title,
        #[ORM\Column] public int $sourceVersion,
        #[ORM\Column(type: 'json')] public array $snapshot,
        #[ORM\Column(type: Types::DATETIME_UTC_IMMUTABLE)] public \DateTimeImmutable $scheduledAt,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }

    public function revision(): string
    {
        return $this->id.':'.$this->version;
    }
}
