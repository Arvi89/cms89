<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class AccountTokenQuery
{
    public function __construct(
        #[Assert\Length(max: 100)] public string $token = '',
        #[Assert\Length(max: 2000)] public string $_target_path = '',
    ) {
    }
}
