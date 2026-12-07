<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

final readonly class CommentSettingsView
{
    public function __construct(
        public bool $requireApproval,
        public int $version,
        public int $cooldownSeconds = 10,
        public int $minuteLimit = 5,
        public int $hourlyLimit = 30,
        public int $ipMinuteLimit = 60,
        public int $ipHourlyLimit = 300,
        public int $duplicateWindowSeconds = 600,
    ) {
    }

    /** @return array<string, int> */
    public function protection(): array
    {
        return [
            'cooldownSeconds' => $this->cooldownSeconds,
            'minuteLimit' => $this->minuteLimit,
            'hourlyLimit' => $this->hourlyLimit,
            'ipMinuteLimit' => $this->ipMinuteLimit,
            'ipHourlyLimit' => $this->ipHourlyLimit,
            'duplicateWindowSeconds' => $this->duplicateWindowSeconds,
        ];
    }
}
