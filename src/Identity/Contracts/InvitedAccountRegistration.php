<?php

declare(strict_types=1);

namespace App\Identity\Contracts;

/** Registration after a trusted extension has authorized an invitation for one address. */
interface InvitedAccountRegistration
{
    public function registerInvited(
        string $email,
        string $name,
        #[\SensitiveParameter] string $password,
        string $returnPath,
        string $username,
    ): void;
}
