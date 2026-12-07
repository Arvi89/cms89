<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Domain;

use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Cms89\Cms\Shared\Error\UserFacingError;

/** The site's single AI choice. Keys live in a separate secret store; only their changes are counted here. */
final class ProviderSettings
{
    private const string MODEL = '/\A[a-zA-Z0-9][a-zA-Z0-9._:\/-]{0,119}\z/D';

    private string $id = 'ai';
    private int $version = 1;
    private bool $enabled = false;
    private string $provider = '';
    private string $model = '';
    private int $keyRevision = 0;

    public function choose(string $provider, string $model, bool $enabled): void
    {
        if (!isset(AiConfiguration::PROVIDERS[$provider])) {
            throw new UserFacingError('Choose OpenAI, Anthropic or Mistral.');
        }
        if (!preg_match(self::MODEL, $model)) {
            throw new UserFacingError('Choose a model for the selected provider.');
        }
        $this->provider = $provider;
        $this->model = $model;
        $this->enabled = $enabled;
    }

    /** Saving a key changes the version, so work started with the old key notices. */
    public function keysChanged(): void
    {
        ++$this->keyRevision;
    }

    public function getVersion(): int
    {
        return $this->version;
    }

    public function isEnabled(): bool
    {
        return $this->enabled;
    }

    public function getProvider(): string
    {
        return $this->provider;
    }

    public function getModel(): string
    {
        return $this->model;
    }
}
