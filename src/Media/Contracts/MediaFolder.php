<?php

declare(strict_types=1);

namespace App\Media\Contracts;

final readonly class MediaFolder
{
    public function __construct(
        public string $id,
        public string $name,
        public int $itemCount = 0,
        public string $scope = 'site',
        public int $archivedItemCount = 0,
    ) {
    }
}
