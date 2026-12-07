<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

final readonly class UserView
{
    public string $username;

    public function __construct(
        public string $id,
        public string $email,
        public string $role,
        public bool $active,
        public int $version,
        public string $displayName = 'Member',
        public bool $emailVerified = true,
        ?string $username = null,
    ) {
        $this->username = $username ?? 'user-'.$id;
    }
}
