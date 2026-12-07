<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

final readonly class PluginDefinition
{
    /** @var list<string> */
    public array $requires;
    /** @var list<string> */
    public array $stylesheets;

    /**
     * @param array<array-key, mixed> $requires
     * @param array<array-key, mixed> $stylesheets
     */
    public function __construct(
        public string $id,
        public string $name,
        public string $version,
        public string $description,
        public int $apiVersion = 1,
        array $requires = [],
        public ?string $settingsRoute = null,
        array $stylesheets = [],
    ) {
        if (!preg_match('/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/D', $id) || strlen($id) > 80
            || '' === trim($name) || mb_strlen($name) > 120 || mb_strlen($description) > 1000
            || !preg_match('/^[0-9]+\.[0-9]+\.[0-9]+(?:[-+][A-Za-z0-9.-]+)?$/D', $version)
            || $apiVersion < 1 || (null !== $settingsRoute && !preg_match('/^[a-zA-Z0-9_.]+$/D', $settingsRoute))) {
            throw new \InvalidArgumentException('Invalid plugin metadata.');
        }
        $dependencies = [];
        foreach ($requires as $dependency) {
            if (!is_string($dependency) || !preg_match('/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/D', $dependency)
                || $id === $dependency || strlen($dependency) > 80) {
                throw new \InvalidArgumentException('Invalid plugin dependency.');
            }
            $dependencies[] = $dependency;
        }
        if (!array_is_list($requires) || count($requires) !== count(array_unique($requires))) {
            throw new \InvalidArgumentException('Plugin dependencies must be a unique list.');
        }
        $assets = [];
        foreach ($stylesheets as $stylesheet) {
            if (!is_string($stylesheet) || !preg_match('~^bundles/[a-zA-Z0-9_-]+(?:/[a-zA-Z0-9_-]+)*[.]css$~D', $stylesheet)) {
                throw new \InvalidArgumentException('Plugin stylesheets must be CSS assets installed under bundles/.');
            }
            $assets[] = $stylesheet;
        }
        if (!array_is_list($stylesheets) || count($stylesheets) !== count(array_unique($stylesheets))) {
            throw new \InvalidArgumentException('Plugin stylesheets must be a unique list.');
        }
        $this->requires = $dependencies;
        $this->stylesheets = $assets;
    }
}
