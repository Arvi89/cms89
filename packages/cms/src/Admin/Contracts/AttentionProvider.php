<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\Contracts;

/** Tag implementations with cms89.admin_attention. Called only for administrators. */
interface AttentionProvider
{
    /** @return list<AttentionItem> */
    public function items(): array;
}
