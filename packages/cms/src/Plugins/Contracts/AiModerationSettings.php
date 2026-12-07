<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

final class AiModerationSettings
{
    public const array DEFAULTS = ['aiProvider' => '', 'aiModel' => ''];

    public static function validate(array $settings): void
    {
        $provider = $settings['aiProvider'];
        $model = $settings['aiModel'];
        if ('' === $provider && '' === $model) {
            return;
        }

        if (!in_array($provider, AiProviderSettingsType::PROVIDERS, true) || !is_string($model)
            || !preg_match('/\A[a-zA-Z0-9][a-zA-Z0-9._:\/-]{0,119}\z/D', $model)) {
            throw new UserFacingError('Choose an AI provider and a valid model, or disable AI advice.');
        }
    }
}
