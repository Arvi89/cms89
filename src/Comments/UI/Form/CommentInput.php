<?php

declare(strict_types=1);

namespace App\Comments\UI\Form;

use Symfony\Component\Validator\Constraints as Assert;

final class CommentInput
{
    public function __construct(
        #[Assert\NotBlank]
        #[Assert\Length(max: 80)]
        public string $authorName = '',
        #[Assert\NotBlank]
        #[Assert\Length(max: 5000)]
        public string $body = '',
    ) {
    }
}
