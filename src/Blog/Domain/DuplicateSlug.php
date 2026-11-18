<?php

declare(strict_types=1);

namespace App\Blog\Domain;

final class DuplicateSlug extends \DomainException
{
    public function __construct()
    {
        parent::__construct('Another post already uses this URL, including a published version. Choose a different URL.');
    }
}
