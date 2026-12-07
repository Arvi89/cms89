<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Contracts;

/** Fresh account eligibility for long-lived integrations, without exposing credentials. */
interface IntegrationAccounts
{
    /** @return array{id:string,email:string,username:string,version:int}|null */
    public function editor(string $id): ?array;
}
