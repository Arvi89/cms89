<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Domain;

interface CommentSettingsRepository
{
    public function get(): ?CommentSettings;

    public function save(CommentSettings $settings): void;
}
