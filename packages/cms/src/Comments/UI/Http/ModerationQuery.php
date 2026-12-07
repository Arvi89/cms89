<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class ModerationQuery
{
    public function __construct(
        #[Assert\Choice(choices: ['review', 'pending', 'approved', 'spam', 'trash', 'all'])]
        public string $status = 'review',
        #[Assert\Range(min: 1, max: 100000)]
        public int $page = 1,
        #[Assert\Regex('/^[a-f0-9]{32}$/D')]
        public ?string $id = null,
    ) {
    }
}
