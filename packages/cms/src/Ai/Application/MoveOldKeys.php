<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Application;

use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Cms89\Cms\Ai\Domain\ProviderSettings;
use Cms89\Cms\Ai\Domain\ProviderSettingsRepository;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Lock\LockFactory;

/**
 * Moves keys saved by AI comment moderation or editorial review before AI settings existed.
 * A key already saved in AI settings wins; the old copies are deleted either way.
 */
final readonly class MoveOldKeys
{
    public function __construct(
        private ProviderKeys $keys,
        private OldProviderKeys $old,
        private ProviderSettingsRepository $settings,
        private LockFactory $locks,
    ) {
    }

    /** @return array<string, string> provider name => what happened */
    public function __invoke(): array
    {
        $lock = $this->locks->createLock(ConfigureAi::LOCK);
        if (!$lock->acquire()) {
            throw new UserFacingError('Another AI settings change is in progress. Try again in a moment.');
        }
        try {
            $report = [];
            $moved = false;
            foreach (AiConfiguration::PROVIDERS as $provider => $name) {
                $old = $this->old->find($provider);
                if (null === $old) {
                    continue;
                }
                if ($this->keys->has($provider)) {
                    $report[$name] = 'kept the key already in AI settings, deleted the copy from '.$old['from'];
                    continue;
                }
                $this->keys->set($provider, $old['key']);
                $report[$name] = 'moved from '.$old['from'];
                $moved = true;
            }
            if ($moved) {
                $settings = $this->settings->get() ?? new ProviderSettings();
                $settings->keysChanged();
                $this->settings->save($settings);
            }
            $this->old->forget();

            return $report;
        } finally {
            $lock->release();
        }
    }
}
