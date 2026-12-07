<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Application;

interface ConnectionTest
{
    /**
     * Sends a short sample request and expects a structured answer, the kind every AI feature uses.
     *
     * @throws \RuntimeException when the provider does not return one
     */
    public function run(string $provider, string $model, #[\SensitiveParameter] string $key): void;
}
