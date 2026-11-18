<?php

declare(strict_types=1);

namespace App\Publishing\Contracts;

interface PublicationSource
{
    public function type(): string;

    public function editorRoute(): string;

    public function draft(string $id): PublicationDraft;

    public function publish(string $id, array $snapshot, ?\DateTimeImmutable $at = null): void;

    /** @return array{template:string, values:array} */
    public function preview(string $id, array $snapshot): array;
}
