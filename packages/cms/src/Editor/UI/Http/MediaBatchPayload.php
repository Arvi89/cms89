<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class MediaBatchPayload
{
    public function __construct(
        #[Assert\Count(min: 1, max: 60)]
        #[Assert\All([new Assert\Collection(fields: [
            'id' => [new Assert\NotBlank(), new Assert\Regex('/^[a-f0-9]{64}\\.(jpg|png|webp|pdf|vid)$/D')],
            'version' => [new Assert\Type('integer'), new Assert\Positive()],
        ])])]
        public array $items,
        #[Assert\Choice(choices: ['move', 'archive', 'restore', 'delete'])]
        public string $action,
        #[Assert\Regex('/^[a-f0-9]{32}$/D')]
        public ?string $folderId = null,
    ) {
    }
}
