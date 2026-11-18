<?php

declare(strict_types=1);

namespace App\Blog\UI\Form;

final class TaxonomyInput
{
    public function __construct(public string $name = '', public string $slug = '')
    {
    }
}
