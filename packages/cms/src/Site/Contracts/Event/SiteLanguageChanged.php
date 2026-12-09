<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts\Event;

/** The public website switched language. Listeners run inside the save, so a failure keeps the old language. */
final readonly class SiteLanguageChanged
{
    public function __construct(public string $from, public string $to)
    {
    }
}
