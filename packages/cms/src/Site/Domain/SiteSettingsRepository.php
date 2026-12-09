<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Domain;

interface SiteSettingsRepository
{
    public function get(): ?SiteSettings;

    public function save(SiteSettings $settings): void;

    /**
     * Runs $operation in one database transaction: everything it saves is kept, or nothing is.
     *
     * @template T
     *
     * @param callable(): T $operation
     *
     * @return T
     */
    public function transactional(callable $operation): mixed;
}
