<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class CommentSettings
{
    private string $id = 'comments';
    private bool $requireApproval = true;
    private int $version = 1;
    private int $cooldownSeconds = 10;
    private int $minuteLimit = 5;
    private int $hourlyLimit = 30;
    private int $ipMinuteLimit = 60;
    private int $ipHourlyLimit = 300;
    private int $duplicateWindowSeconds = 600;

    public function getId(): string
    {
        return $this->id;
    }

    public function requiresApproval(): bool
    {
        return $this->requireApproval;
    }

    public function getVersion(): int
    {
        return $this->version;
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

    /** @param array<string, mixed> $protection */
    public function configure(bool $requireApproval, array $protection = []): void
    {
        $ranges = [
            'cooldownSeconds' => [0, 60], 'minuteLimit' => [1, 60], 'hourlyLimit' => [1, 3000],
            'ipMinuteLimit' => [10, 10000], 'ipHourlyLimit' => [10, 50000],
            'duplicateWindowSeconds' => [0, 3600],
        ];
        if (array_diff_key($protection, $ranges)) {
            throw new UserFacingError('Choose valid comment protection settings.');
        }
        $values = array_replace($this->protection(), $protection);
        foreach ($ranges as $key => [$minimum, $maximum]) {
            if (!is_int($values[$key]) || $values[$key] < $minimum || $values[$key] > $maximum) {
                throw new UserFacingError('Choose comment protection values within the allowed ranges.');
            }
        }
        if ($values['hourlyLimit'] < $values['minuteLimit']
            || $values['ipMinuteLimit'] < $values['minuteLimit']
            || $values['ipHourlyLimit'] < max($values['ipMinuteLimit'], $values['hourlyLimit'])) {
            throw new UserFacingError('Hourly limits must be at least the minute limits, and network limits must be at least the account limits.');
        }
        $this->requireApproval = $requireApproval;
        $this->cooldownSeconds = $values['cooldownSeconds'];
        $this->minuteLimit = $values['minuteLimit'];
        $this->hourlyLimit = $values['hourlyLimit'];
        $this->ipMinuteLimit = $values['ipMinuteLimit'];
        $this->ipHourlyLimit = $values['ipHourlyLimit'];
        $this->duplicateWindowSeconds = $values['duplicateWindowSeconds'];
    }
}
