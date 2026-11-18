<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface SidebarBlockTypes
{
    /** @return list<SidebarBlockType> */
    public function all(): array;

    public function get(string $name): SidebarBlockType;
}
