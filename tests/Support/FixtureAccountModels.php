<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Cms89\Cms\Ai\Application\AccountModels;

/** One model per provider, so tests never call a provider to list models. */
final class FixtureAccountModels implements AccountModels
{
    public const array MODELS = ['openai' => 'gpt-4o-mini', 'anthropic' => 'claude-haiku-4-5', 'mistral' => 'mistral-small-latest'];

    public function forKey(string $provider, #[\SensitiveParameter] string $key, bool $refresh = false): array
    {
        return ['models' => [self::MODELS[$provider]], 'status' => 'ready'];
    }
}
