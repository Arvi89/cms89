<?php

declare(strict_types=1);

namespace App\Blog\Domain;

interface ReportedCommentIds
{
    /** @return list<string> */
    public function ids(): array;
}
