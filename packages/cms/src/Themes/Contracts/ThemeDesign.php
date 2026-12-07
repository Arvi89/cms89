<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

/** Values and the customization controls elected by each theme author. */
final class ThemeDesign
{
    private const CHOICES = ['font' => ['serif', 'sans'], 'width' => ['comfortable', 'wide'], 'radius' => ['square', 'soft', 'round']];
    private const LEGACY_POSITIONS = ['after-content', 'before-content', 'left', 'right', 'hidden'];

    public static function defaults(): array
    {
        return ['accent' => '#235448', 'background' => '#faf9f6', 'text' => '#203c35', 'muted' => '#69756e', 'font' => 'serif', 'width' => 'comfortable', 'radius' => 'soft'];
    }

    /** Legacy helper; runtime values must be resolved against a theme. */
    public static function normalize(array $settings): array
    {
        if ([] !== array_diff(array_keys($settings), [...array_keys(self::defaults()), 'postTopicsPosition'])) {
            throw new ThemeInvalid('Unsupported theme design setting.');
        }
        $values = [...self::defaults(), ...$settings];
        foreach (self::defaults() as $key => $default) {
            $values[$key] = self::coreValue($key, $values[$key]);
        }
        if (array_key_exists('postTopicsPosition', $values)
            && (!is_string($values['postTopicsPosition']) || !in_array($values['postTopicsPosition'], self::LEGACY_POSITIONS, true))) {
            throw new ThemeInvalid('Choose a supported legacy post topics position.');
        }

        return $values;
    }

    public static function controls(Theme $theme): array
    {
        return self::definitions($theme->settings);
    }

    public static function normalizeDefaults(array $defaults, ?array $definitions = null): array
    {
        $controls = self::definitions($definitions);
        $core = [...array_keys(self::defaults()), 'postTopicsPosition'];
        if ([] !== array_diff(array_keys($defaults), [...$core, ...array_keys($controls)])) {
            throw new ThemeInvalid('Declare custom default values in the theme settings schema.');
        }
        $values = self::normalize(array_intersect_key($defaults, array_flip($core)));
        foreach ($controls as $key => $control) {
            if (!array_key_exists($key, $values)) {
                if (!array_key_exists($key, $defaults)) {
                    throw new ThemeInvalid('Every custom theme setting requires a default value.');
                }
                $values[$key] = $defaults[$key];
            }
            $values[$key] = self::value($key, $control, $values[$key]);
        }

        return $values;
    }

    /** Read old preferences without allowing fixed-value overrides or rewriting storage. */
    public static function resolve(Theme $theme, array $stored = []): array
    {
        $values = self::normalizeDefaults($theme->defaults, $theme->settings);
        unset($values['postTopicsPosition']);
        foreach (self::controls($theme) as $key => $control) {
            if (!array_key_exists($key, $stored)) {
                continue;
            }
            try {
                $values[$key] = self::value($key, $control, $stored[$key]);
            } catch (ThemeInvalid) {
                // Removed choices and changed types fall back to the author's default.
            }
        }

        return $values;
    }

    /** Strict writes reject hidden controls instead of persisting ignored values. */
    public static function submit(Theme $theme, array $submitted): array
    {
        $controls = self::controls($theme);
        if ([] !== array_diff(array_keys($submitted), array_keys($controls))) {
            throw new ThemeInvalid('This theme does not allow that design setting to be changed.');
        }
        $values = self::resolve($theme);
        foreach ($submitted as $key => $value) {
            $values[$key] = self::value($key, $controls[$key], $value);
        }

        return $values;
    }

    private static function definitions(?array $definitions): array
    {
        if (null === $definitions) {
            return self::legacyControls();
        }
        if (([] !== $definitions && array_is_list($definitions)) || count($definitions) > 20) {
            throw new ThemeInvalid('Declare at most 20 named theme settings.');
        }
        $result = [];
        foreach ($definitions as $key => $definition) {
            if (!is_string($key) || !preg_match('/^[a-z][a-zA-Z0-9]{0,39}$/D', $key)
                || in_array($key, ['version', 'postTopicsPosition'], true) || !is_array($definition)
                || [] !== array_diff(array_keys($definition), ['type', 'label', 'group', 'help', 'options', 'maxLength'])) {
                throw new ThemeInvalid('Use valid named theme setting definitions.');
            }
            $type = $definition['type'] ?? null;
            if (!in_array($type, ['color', 'select', 'boolean', 'text'], true)) {
                throw new ThemeInvalid('Choose a supported theme setting type.');
            }
            if (array_key_exists($key, self::defaults()) && $type !== (isset(self::CHOICES[$key]) ? 'select' : 'color')) {
                throw new ThemeInvalid('Core design values must retain their supported control type.');
            }
            $control = ['type' => $type, 'label' => self::label($definition['label'] ?? null, 80), 'group' => self::label($definition['group'] ?? 'Design', 60), 'help' => self::label($definition['help'] ?? '', 240, true)];
            if ('select' === $type) {
                $options = $definition['options'] ?? null;
                if (!is_array($options) || [] === $options || array_is_list($options) || count($options) > 12) {
                    throw new ThemeInvalid('Select settings require between one and twelve named options.');
                }
                $choices = [];
                foreach ($options as $value => $label) {
                    if (!preg_match('/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,39}$/D', (string) $value)
                        || isset(self::CHOICES[$key]) && !in_array((string) $value, self::CHOICES[$key], true)) {
                        throw new ThemeInvalid('Use supported values for theme select options.');
                    }
                    $choices[$value] = self::label($label, 80);
                }
                $control['options'] = $choices;
            } elseif (array_key_exists('options', $definition)) {
                throw new ThemeInvalid('Only select controls accept options.');
            }
            if ('text' === $type) {
                $limit = $definition['maxLength'] ?? 200;
                if (!is_int($limit) || $limit < 1 || $limit > 200) {
                    throw new ThemeInvalid('Theme text settings support at most 200 characters.');
                }
                $control['maxLength'] = $limit;
            } elseif (array_key_exists('maxLength', $definition)) {
                throw new ThemeInvalid('Only text controls accept a maximum length.');
            }
            $result[$key] = $control;
        }

        return $result;
    }

    private static function value(string $key, array $control, mixed $value): mixed
    {
        if (array_key_exists($key, self::defaults())) {
            $value = self::coreValue($key, $value);
        }
        $valid = match ($control['type']) {
            'color' => is_string($value) && 1 === preg_match('/^#[a-f0-9]{6}$/iD', $value),
            'select' => is_string($value) && array_key_exists($value, $control['options']),
            'boolean' => is_bool($value),
            'text' => is_string($value) && mb_strlen($value) <= $control['maxLength'] && !str_contains($value, "\0"),
            default => false,
        };
        if (!$valid) {
            throw new ThemeInvalid('Choose a valid value for '.$control['label'].'.');
        }

        return 'color' === $control['type'] ? strtolower($value) : $value;
    }

    private static function coreValue(string $key, mixed $value): string
    {
        if (!is_string($value) || (isset(self::CHOICES[$key])
            ? !in_array($value, self::CHOICES[$key], true)
            : 1 !== preg_match('/^#[a-f0-9]{6}$/iD', $value))) {
            throw new ThemeInvalid('Choose a supported '.$key.' value.');
        }

        return isset(self::CHOICES[$key]) ? $value : strtolower($value);
    }

    private static function label(mixed $value, int $limit, bool $empty = false): string
    {
        if (!is_string($value) || mb_strlen($value) > $limit || (!$empty && '' === trim($value)) || preg_match('/[\x00-\x1f\x7f]/u', $value)) {
            throw new ThemeInvalid('Use short plain-text labels and descriptions for theme controls.');
        }

        return trim($value);
    }

    private static function legacyControls(): array
    {
        $controls = [];
        foreach (['accent' => 'Accent', 'background' => 'Background', 'text' => 'Text', 'muted' => 'Secondary text'] as $key => $label) {
            $controls[$key] = ['type' => 'color', 'label' => $label, 'group' => 'Color palette', 'help' => ''];
        }
        foreach (['font' => ['Typography', ['serif' => 'Serif', 'sans' => 'Sans serif']], 'width' => ['Reading width', ['comfortable' => 'Comfortable', 'wide' => 'Wide']], 'radius' => ['Corners', ['square' => 'Square', 'soft' => 'Soft', 'round' => 'Rounded']]] as $key => [$label, $options]) {
            $controls[$key] = ['type' => 'select', 'label' => $label, 'group' => 'Shape & typography', 'help' => '', 'options' => $options];
        }

        return $controls;
    }
}
