<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

/** Optional usage projection for blocks containing shared media references. */
interface SidebarMediaReferences
{
    /** @return list<string> File IDs and gallery:<id> references */
    public function mediaReferenceIds(array $settings): array;
}
