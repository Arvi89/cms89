<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

/**
 * Optional for a block type whose ready-made text is translated. When the site switches language,
 * a block of this type that still shows that text, word for word, moves to the new language.
 */
interface SidebarLanguageDefaults
{
    /**
     * The ready-made settings with their text in $language ('en' or 'fr'); defaults() gives them in the site's language.
     *
     * @return array<string, mixed>
     */
    public function defaultsIn(string $language): array;
}
