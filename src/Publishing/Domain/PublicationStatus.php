<?php

declare(strict_types=1);

namespace App\Publishing\Domain;

enum PublicationStatus: string
{
    case Scheduled = 'scheduled';
    /** Being published inside the publishing transaction. */
    case Processing = 'processing';
    case Failed = 'failed';
    /** Set by a backup restore until someone schedules the content again. */
    case Paused = 'paused';
}
