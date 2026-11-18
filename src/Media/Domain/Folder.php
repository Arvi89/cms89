<?php

declare(strict_types=1);

namespace App\Media\Domain;

final class Folder
{
    private string $scope = 'site';

    public function __construct(private string $id, private string $name)
    {
        if (!preg_match('/^[a-f0-9]{32}$/D', $id)) {
            throw new \DomainException('Choose a valid media collection.');
        }
        $this->rename($name);
    }

    public function rename(string $name): void
    {
        $name = trim($name);
        if ('' === $name || mb_strlen($name) > 100 || preg_match('/[\x00-\x1f\x7f]/u', $name)) {
            throw new \DomainException('Collection names must contain 1 to 100 readable characters.');
        }
        $this->name = $name;
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getScope(): string
    {
        return $this->scope;
    }
}
