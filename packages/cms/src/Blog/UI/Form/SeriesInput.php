<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Form;

final class SeriesInput
{
    public function __construct(
        public string $title = '',
        public string $slug = '',
        public string $description = '',
        public ?string $order = '',
        public ?string $version = '0',
    ) {
    }
}
