<?php

declare(strict_types=1);

namespace App\Admin\Contracts;

/** Tag implementations with cms89.admin_attention. Called only for administrators. */
interface AttentionProvider
{
    /** @return list<AttentionItem> */
    public function items(): array;
}
