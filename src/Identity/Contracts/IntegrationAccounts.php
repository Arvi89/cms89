<?php

declare(strict_types=1);

namespace App\Identity\Contracts;

/** Fresh account eligibility for long-lived integrations, without exposing credentials. */
interface IntegrationAccounts
{
    /** @return array{id:string,email:string,username:string,version:int}|null */
    public function editor(string $id): ?array;
}
