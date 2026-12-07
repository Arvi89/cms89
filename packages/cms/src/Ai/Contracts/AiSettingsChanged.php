<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Contracts;

final class AiSettingsChanged extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('AI settings changed. Reload this page and try again.');
    }
}
