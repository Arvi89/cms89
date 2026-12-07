<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Cms89\Cms\Plugins\Contracts\AiAccountModels;

final class FixtureAiAccountModels implements AiAccountModels
{
    public function forSavedKeys(callable $readKey, ?string $refreshProvider = null): array
    {
        $accounts = [];
        foreach (['openai' => 'gpt-4o-mini', 'anthropic' => 'claude-haiku-4-5', 'mistral' => 'mistral-small-latest'] as $provider => $model) {
            $saved = null !== $readKey($provider);
            $accounts[$provider] = ['models' => $saved ? [$model] : [], 'status' => $saved ? 'ready' : 'missing'];
        }

        return $accounts;
    }
}
