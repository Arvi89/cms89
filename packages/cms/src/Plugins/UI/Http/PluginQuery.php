<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class PluginQuery
{
    public const array STATUSES = ['all', 'enabled', 'disabled'];

    public function __construct(
        #[Assert\Length(max: 200)] public string $q = '',
        #[Assert\Choice(choices: self::STATUSES)] public string $status = 'all',
    ) {
    }

    /** @return array<string, string> */
    public function parameters(?string $status = null): array
    {
        $status ??= $this->status;

        return array_filter([
            'q' => trim($this->q),
            'status' => 'all' === $status ? '' : $status,
        ], static fn (string $value): bool => '' !== $value);
    }

    /** @return array{plugins?: array<string, string>} */
    public function context(): array
    {
        $parameters = $this->parameters();

        return [] === $parameters ? [] : ['plugins' => $parameters];
    }
}
