<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

/** Validation and editor metadata for a module-owned sidebar block. */
interface SidebarBlockType
{
    public function name(): string;

    public function label(): string;

    public function fields(): array;

    public function defaults(): array;

    public function normalize(array $settings): array;

    /** @return list<string> */
    public function imageIds(array $settings): array;
}
