<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

interface PageSidebarChoices
{
    /** Choices available from the currently applied theme. */
    public function options(array $stored = [], ?string $pageId = null, ?string $routeKey = null): array;

    public function validate(
        array $choice,
        ?string $pageId = null,
        ?string $routeKey = null,
        array $previous = [],
    ): array;

    /** Resolve a saved preference against a draft or applied theme snapshot. */
    public function resolve(array $choice, ThemeView $view, string $kind = 'page', bool $isHome = false): array;

    /** Resolve each declared region independently, retaining the single-region projection above. */
    public function resolveAll(array $choice, ThemeView $view, string $kind = 'page', bool $isHome = false): array;
}
