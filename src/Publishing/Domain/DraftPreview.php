<?php

declare(strict_types=1);

namespace App\Publishing\Domain;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'publishing_previews')]
#[ORM\UniqueConstraint(name: 'publishing_content_preview', columns: ['content_type', 'content_id'])]
final class DraftPreview
{
    #[ORM\Id, ORM\Column(length: 32)]
    public string $id;

    public function __construct(
        #[ORM\Column(length: 20)] public string $contentType,
        #[ORM\Column(length: 32)] public string $contentId,
        #[ORM\Column(length: 200)] public string $title,
        #[ORM\Column] public int $sourceVersion,
        #[ORM\Column(type: 'json')] public array $snapshot,
        #[ORM\Column(type: 'datetime_immutable')] public \DateTimeImmutable $expiresAt,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }
}
