<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Contracts;

/** The administrators' choice to let visitors create their own accounts. */
interface VisitorRegistration
{
    public function isOpen(): bool;

    /** Changes each time the choice is saved, so a settings screen can tell when it is out of date. */
    public function version(): int;

    /** @throws RegistrationConflict when the choice was saved again after $version was read */
    public function choose(bool $open, int $version): void;
}
