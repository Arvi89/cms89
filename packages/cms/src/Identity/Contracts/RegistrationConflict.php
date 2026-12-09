<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Contracts;

final class RegistrationConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('Registration was changed in another tab. Reload this screen before saving again.');
    }
}
