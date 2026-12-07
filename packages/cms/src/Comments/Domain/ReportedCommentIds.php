<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Domain;

interface ReportedCommentIds
{
    /** @return list<string> */
    public function ids(): array;
}
