<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class Pattern
{
    private string $id;
    private int $version = 1;
    private string $name;
    private array $document;
    private int $blocks;
    private \DateTimeImmutable $updatedAt;

    public function __construct(string $name, array $document)
    {
        $this->id = bin2hex(random_bytes(16));
        $this->revise($name, $document);
    }

    public function revise(string $name, array $document): void
    {
        $this->rename($name);
        if ([] === ($document['content'] ?? [])) {
            throw new UserFacingError('Select at least one block to save a pattern.');
        }
        $this->document = $document;
        $this->blocks = count($document['content']);
    }

    public function rename(string $name): void
    {
        $name = trim($name);
        if ('' === $name || mb_strlen($name) > 120) {
            throw new UserFacingError('Use a pattern name between 1 and 120 characters.');
        }
        $this->name = $name;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getVersion(): int
    {
        return $this->version;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getDocument(): array
    {
        return $this->document;
    }

    public function getBlocks(): int
    {
        return $this->blocks;
    }

    public function getUpdatedAt(): \DateTimeImmutable
    {
        return $this->updatedAt;
    }
}
