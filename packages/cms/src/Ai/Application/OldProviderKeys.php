<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Application;

/** Keys that versions before AI settings kept in plugin storage. Only the upgrade reads them. */
interface OldProviderKeys
{
    /** @return array{key: string, from: string}|null where "from" names the plugin that kept it */
    public function find(string $provider): ?array;

    /** Deletes every old copy, moved or not, so no unused key stays on the server. */
    public function forget(): void;
}
