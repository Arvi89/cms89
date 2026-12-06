<?php

declare(strict_types=1);

namespace App\Comments\Domain;

interface CommentSettingsRepository
{
    public function get(): ?CommentSettings;

    public function save(CommentSettings $settings): void;
}
