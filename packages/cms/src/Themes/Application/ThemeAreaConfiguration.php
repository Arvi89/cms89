<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Cms89\Cms\Themes\Contracts\SidebarLanguageDefaults;
use Cms89\Cms\Themes\Contracts\SidebarMediaReferences;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

/** Normalizes module-owned blocks without coupling Themes to their content or queries. */
final readonly class ThemeAreaConfiguration
{
    private const MAX_BYTES = 500_000;
    private const MAX_BLOCKS = 40;

    public function __construct(private RegisteredSidebarBlockTypes $types, #[Autowire(lazy: true)] private ?SiteIdentityProvider $site = null)
    {
    }

    /** Validate manifest structure independently from the enabled modules. */
    public static function definitions(array $areas): array
    {
        if (([] !== $areas && array_is_list($areas)) || count($areas) > 8) {
            throw new ThemeInvalid('Declare up to eight named theme areas.');
        }
        $result = [];
        $ids = [];
        $aliases = [];
        $count = 0;
        foreach ($areas as $name => $area) {
            if (!is_string($name) || !preg_match('/^[a-z][a-zA-Z0-9]{0,39}$/D', $name)
                || !is_array($area) || [] !== array_diff(array_keys($area), ['label', 'description', 'allowedBlocks', 'maxBlocks', 'defaults', 'aliases'])) {
                throw new ThemeInvalid('Use valid theme area names and declarations.');
            }
            $previousNames = array_key_exists('aliases', $area) ? $area['aliases'] : [];
            if (!is_array($previousNames) || !array_is_list($previousNames) || count($previousNames) > 8) {
                throw new ThemeInvalid('Use up to eight previous names for a theme area.');
            }
            foreach ($previousNames as $alias) {
                if (!is_string($alias) || !preg_match('/^[a-z][a-zA-Z0-9]{0,39}$/D', $alias)
                    || array_key_exists($alias, $areas) || isset($aliases[$alias])) {
                    throw new ThemeInvalid('Previous theme area names must be unique and cannot name another declared area.');
                }
                $aliases[$alias] = true;
            }
            $label = $area['label'] ?? null;
            $description = $area['description'] ?? '';
            $allowed = $area['allowedBlocks'] ?? null;
            $maximum = $area['maxBlocks'] ?? null;
            $defaults = $area['defaults'] ?? [];
            if (!is_string($label) || '' === trim($label) || mb_strlen($label) > 80 || !is_string($description) || mb_strlen($description) > 240 || preg_match('/[\x00-\x1f\x7f]/u', $label.$description)
                || !is_array($allowed) || !array_is_list($allowed) || [] === $allowed || count($allowed) > 40
                || !is_int($maximum) || $maximum < 1 || $maximum > 10 || !is_array($defaults) || !array_is_list($defaults) || count($defaults) > $maximum) {
                throw new ThemeInvalid('Each theme area needs a label, allowed block types and a limit from one to ten.');
            }
            $seen = [];
            foreach ($allowed as $type) {
                if (!is_string($type) || !preg_match('/^[a-z][a-zA-Z0-9]*(?:\.[a-z][a-zA-Z0-9]*)+$/D', $type) || strlen($type) > 80 || isset($seen[$type])) {
                    throw new ThemeInvalid('Declare unique, module-qualified area block types.');
                }
                $seen[$type] = true;
            }
            foreach ($defaults as $placement) {
                self::placementShape($placement);
                if (!isset($seen[$placement['type']]) || isset($ids[$placement['id']])) {
                    throw new ThemeInvalid('Default area blocks need unique IDs and an allowed type.');
                }
                $ids[$placement['id']] = true;
                ++$count;
            }
            $result[$name] = ['label' => trim($label), 'description' => trim($description), 'allowedBlocks' => $allowed, 'maxBlocks' => $maximum, 'defaults' => $defaults];
            if (array_key_exists('aliases', $area)) {
                $result[$name]['aliases'] = $previousNames;
            }
        }
        if ($count > self::MAX_BLOCKS) {
            throw new ThemeInvalid('Use at most forty area blocks per theme.');
        }
        self::checkSize($result);

        return $result;
    }

    public function normalizeDefaults(Theme $theme): array
    {
        $areas = self::definitions($theme->areas);
        foreach ($areas as $area) {
            foreach ($area['allowedBlocks'] as $type) {
                $this->types->get($type);
            }
        }

        return $this->normalize($areas, [], true);
    }

    /** Validate a complete submission, applying defaults to omitted areas. */
    public function submit(Theme $theme, array $stored): array
    {
        return $this->normalize($this->inSiteLanguage($theme, $stored), $stored, true);
    }

    /** Validate an area patch while preserving other saved arrangements. */
    public function submitChanges(Theme $theme, array $stored, array $changes): array
    {
        $areas = $this->inSiteLanguage($theme, $stored);
        self::checkSubmittedKeys($areas, $changes);
        $merged = $this->normalize($areas, $stored, false);
        foreach ($areas as $name => $area) {
            foreach ([$name, ...($area['aliases'] ?? [])] as $key) {
                if (array_key_exists($key, $changes)) {
                    $merged[$name] = $changes[$key];
                    break;
                }
            }
        }

        return $this->normalize($areas, $merged, true);
    }

    /** Obsolete module blocks are omitted; an explicitly empty area stays empty. */
    public function resolve(Theme $theme, array $stored = []): array
    {
        return $this->normalize($this->inSiteLanguage($theme, $stored), $stored, false);
    }

    /**
     * Saved areas once the site has switched language: ready-made text that nobody rewrote, the
     * theme's or a block type's, moves to the new language, and text someone wrote stays as written.
     *
     * @param array<array-key, mixed> $stored
     *
     * @return array<array-key, mixed>
     */
    public function switchLanguage(Theme $theme, array $stored, string $from, string $to): array
    {
        foreach (self::definitions($theme->areas) as $name => $area) {
            foreach ([$name, ...($area['aliases'] ?? [])] as $key) {
                if (array_key_exists($key, $stored)) {
                    if (is_array($stored[$key])) {
                        $stored[$key] = $this->blocksIn($area['defaults'], $stored[$key], $theme->translations, $from, $to);
                    }
                    break;
                }
            }
        }

        return $stored;
    }

    /**
     * The same, for blocks saved outside the theme's areas, such as a sidebar variation copied from one.
     *
     * @param array<array-key, mixed> $blocks
     *
     * @return array<array-key, mixed>
     */
    public function switchBlocksLanguage(Theme $theme, string $area, array $blocks, string $from, string $to): array
    {
        $definition = self::definitions($theme->areas)[$area] ?? null;

        return null === $definition ? $blocks : $this->blocksIn($definition['defaults'], $blocks, $theme->translations, $from, $to);
    }

    /** @return list<string> */
    public function imageIds(array $areas): array
    {
        return $this->collectMediaIds($areas, false);
    }

    /** @return list<string> File IDs and gallery:<id> references */
    public function mediaReferenceIds(array $areas): array
    {
        return $this->collectMediaIds($areas, true);
    }

    /** @return list<string> */
    private function collectMediaIds(array $areas, bool $sharedReferences): array
    {
        $ids = [];
        foreach ($areas as $placements) {
            if (!is_array($placements)) {
                continue;
            }
            foreach ($placements as $placement) {
                if (!is_array($placement) || !is_string($placement['type'] ?? null) || !is_array($placement['settings'] ?? null)) {
                    continue;
                }
                try {
                    $type = $this->types->get($placement['type']);
                    $settings = $type->normalize($placement['settings']);
                    $references = $sharedReferences && $type instanceof SidebarMediaReferences
                        ? $type->mediaReferenceIds($settings) : $type->imageIds($settings);
                    foreach ($references as $id) {
                        if (preg_match('/^[a-f0-9]{64}\.[a-z0-9]{2,4}$/D', $id)
                            || ($sharedReferences && preg_match('/^gallery:[a-f0-9]{32}$/D', $id))) {
                            $ids[$id] = true;
                        }
                    }
                } catch (UserFacingError) {
                    // A removed module must not prevent other theme settings from being saved.
                }
            }
        }

        return array_keys($ids);
    }

    private function normalize(array $areas, array $stored, bool $strict): array
    {
        if ($strict) {
            self::checkSubmittedKeys($areas, $stored);
        }
        $result = [];
        $ids = [];
        $count = 0;
        foreach ($areas as $name => $area) {
            $placements = $area['defaults'];
            foreach ([$name, ...($area['aliases'] ?? [])] as $key) {
                if (array_key_exists($key, $stored)) {
                    $placements = $stored[$key];
                    break;
                }
            }
            $result[$name] = [];
            if (!is_array($placements) || !array_is_list($placements)) {
                if ($strict) {
                    throw new ThemeInvalid('Area blocks must be an ordered list.');
                }
                $placements = $area['defaults'];
            }
            if ($strict && count($placements) > $area['maxBlocks']) {
                throw new ThemeInvalid('The '.$area['label'].' area allows at most '.$area['maxBlocks'].' blocks.');
            }
            foreach ($placements as $placement) {
                try {
                    self::placementShape($placement);
                    if (!in_array($placement['type'], $area['allowedBlocks'], true)) {
                        throw new ThemeInvalid('This block is not allowed in '.$area['label'].'.');
                    }
                    if (isset($ids[$placement['id']])) {
                        throw new ThemeInvalid('Each area block needs a unique ID.');
                    }
                    if (count($result[$name]) >= $area['maxBlocks'] || $count >= self::MAX_BLOCKS) {
                        throw new ThemeInvalid('The theme contains too many area blocks.');
                    }
                    $type = $this->types->get($placement['type']);
                    $settings = $type->normalize($placement['settings']);
                    if ([] !== $settings && array_is_list($settings)) {
                        throw new ThemeInvalid('Area block settings must be an object.');
                    }
                    $normalized = ['id' => $placement['id'], 'type' => $placement['type'], 'settings' => $settings];
                    self::checkSize([...$result, $name => [...$result[$name], $normalized]]);
                    $result[$name][] = $normalized;
                    $ids[$placement['id']] = true;
                    ++$count;
                } catch (UserFacingError $exception) {
                    if ($strict) {
                        throw $exception;
                    }
                }
            }
        }
        self::checkSize($result);

        return $result;
    }

    /**
     * The theme's areas, with the ready-made blocks of areas nobody has saved yet in the site's language.
     * Saved blocks keep their text: it follows the site's language through switchLanguage().
     *
     * @param array<array-key, mixed> $stored
     *
     * @return array<string, array{label: string, description: string, allowedBlocks: list<string>, maxBlocks: int, defaults: list<mixed>, aliases?: list<string>}>
     */
    private function inSiteLanguage(Theme $theme, array $stored): array
    {
        $areas = self::definitions($theme->areas);
        $language = null;
        foreach ($areas as $name => $area) {
            foreach ([$name, ...($area['aliases'] ?? [])] as $key) {
                if (array_key_exists($key, $stored)) {
                    continue 2;
                }
            }
            $language ??= $this->site?->language() ?? 'en';
            $areas[$name]['defaults'] = $this->blocksIn($area['defaults'], $area['defaults'], $theme->translations, 'en', $language);
        }

        return $areas;
    }

    /**
     * Moves ready-made text from one language to another: the theme's own, in blocks that came from
     * its ready-made ones (same ID and type), and the block type's own, in any block of a type that
     * offers its text in each language. Text is matched by value, wherever it sits in the settings,
     * so moving paragraphs around does not stop it from following the language. Anything else is
     * text someone wrote, and stays.
     *
     * @param list<mixed>                          $defaults     the area's ready-made blocks, as the theme wrote them
     * @param array<array-key, mixed>              $blocks
     * @param array<string, array<string, string>> $translations
     *
     * @return array<array-key, mixed>
     */
    private function blocksIn(array $defaults, array $blocks, array $translations, string $from, string $to): array
    {
        if ($from === $to) {
            return $blocks;
        }
        $ready = [];
        foreach ($defaults as $default) {
            if (is_array($default) && is_string($default['id'] ?? null) && is_string($default['type'] ?? null) && is_array($default['settings'] ?? null)) {
                $ready[$default['id']] = $default;
            }
        }
        $typeWords = [];
        foreach ($blocks as $index => $block) {
            if (!is_array($block) || !is_string($block['id'] ?? null) || !is_string($block['type'] ?? null) || !is_array($block['settings'] ?? null)) {
                continue;
            }
            $words = [];
            if (($ready[$block['id']]['type'] ?? null) === $block['type']) {
                array_walk_recursive($ready[$block['id']]['settings'], static function (mixed $text) use (&$words, $translations, $from, $to): void {
                    if (is_string($text) && (isset($translations[$from][$text]) || isset($translations[$to][$text]))) {
                        $words[$translations[$from][$text] ?? $text] = $translations[$to][$text] ?? $text;
                    }
                });
            }
            // The theme's wording comes first: it is what the theme's own blocks showed.
            $words += $typeWords[$block['type']] ??= $this->typeWords($block['type'], $from, $to);
            $settings = $block['settings'];
            $changed = false;
            array_walk_recursive($settings, static function (mixed &$value) use ($words, &$changed): void {
                if (is_string($value) && isset($words[$value]) && $words[$value] !== $value) {
                    $value = $words[$value];
                    $changed = true;
                }
            });
            if (!$changed) {
                continue;
            }
            try {
                $blocks[$index]['settings'] = $this->types->get($block['type'])->normalize($settings);
            } catch (UserFacingError) {
                // A translation that does not fit the block's limits leaves the text as it was.
            }
        }

        return $blocks;
    }

    /**
     * The block type's ready-made text in one language, mapped to the same text in the other.
     *
     * @return array<string, string>
     */
    private function typeWords(string $name, string $from, string $to): array
    {
        try {
            $type = $this->types->get($name);
        } catch (UserFacingError) {
            return [];
        }
        if (!$type instanceof SidebarLanguageDefaults) {
            return [];
        }
        $before = $type->defaultsIn($from);
        $words = [];
        foreach ($type->defaultsIn($to) as $key => $text) {
            if (is_string($text) && is_string($before[$key] ?? null) && '' !== $before[$key]) {
                $words[$before[$key]] = $text;
            }
        }

        return $words;
    }

    private static function checkSubmittedKeys(array $areas, array $submitted): void
    {
        $names = array_keys($areas);
        foreach ($areas as $area) {
            $names = [...$names, ...($area['aliases'] ?? [])];
        }
        if (([] !== $submitted && array_is_list($submitted)) || [] !== array_diff(array_keys($submitted), $names)) {
            throw new ThemeInvalid('This theme does not declare that area.');
        }
        self::checkSize($submitted);
    }

    private static function placementShape(mixed $placement): void
    {
        if (!is_array($placement) || [] !== array_diff(array_keys($placement), ['id', 'type', 'settings'])
            || !is_string($placement['id'] ?? null) || !preg_match('/^[a-f0-9]{32}$/D', $placement['id'])
            || !is_string($placement['type'] ?? null) || !is_array($placement['settings'] ?? null)
            || ([] !== $placement['settings'] && array_is_list($placement['settings']))) {
            throw new ThemeInvalid('Use valid area blocks with stable IDs, a type and settings.');
        }
    }

    private static function checkSize(array $value): void
    {
        try {
            $json = json_encode($value, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            throw new ThemeInvalid('Theme area settings must contain valid JSON values.');
        }
        if (strlen($json) > self::MAX_BYTES) {
            throw new ThemeInvalid('Keep the theme area configuration below 500 KB.');
        }
    }
}
