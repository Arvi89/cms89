<?php

declare(strict_types=1);

namespace App\Blog\Domain;

interface CommentSettingsRepository
{
    public function get(): ?CommentSettings;

    public function save(CommentSettings $settings): void;
}
