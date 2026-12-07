<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class GalleryPayload
{
    public function __construct(
        #[Assert\NotBlank] #[Assert\Length(max: 120)] public string $name,
        #[Assert\Count(min: 1, max: 20)] #[Assert\All([new Assert\Type('array')])] public array $images,
        #[Assert\Choice(choices: ['grid', 'slideshow'])] public string $layout = 'grid',
        #[Assert\Choice(choices: [2, 3, 4])] public int $columns = 3,
        public bool $lightbox = true,
        #[Assert\PositiveOrZero] public int $version = 0,
    ) {
    }
}
