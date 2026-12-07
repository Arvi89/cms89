<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

final readonly class AiModerationSubmission
{
    /** @param array<string, string> $fields Deliberately selected public text fields, keyed by label. */
    public function __construct(
        public string $kind,
        public string $title,
        public int $version,
        public array $fields,
        public string $language,
    ) {
    }
}
