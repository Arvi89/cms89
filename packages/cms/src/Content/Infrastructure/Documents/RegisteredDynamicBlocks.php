<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Documents;

use Cms89\Cms\Content\Application\DynamicBlocks;
use Cms89\Cms\Content\Contracts\BlockPresentation;
use Cms89\Cms\Content\Contracts\DynamicBlockRenderer;
use Cms89\Cms\Content\Contracts\DynamicBlockType;
use Cms89\Cms\Content\Contracts\PaginatedBlockType;
use Cms89\Cms\Plugins\Contracts\PluginContribution;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(DynamicBlocks::class)]
final readonly class RegisteredDynamicBlocks implements DynamicBlocks
{
    /** @var array<string, DynamicBlockType> */
    private array $types;
    /** @var iterable<DynamicBlockRenderer> */
    private iterable $renderers;

    /** @param iterable<DynamicBlockType> $types
     * @param iterable<DynamicBlockRenderer> $renderers
     */
    public function __construct(
        #[AutowireIterator('app.document_block_type')] iterable $types,
        #[AutowireIterator('app.document_block_renderer')] iterable $renderers,
        private ?PluginManager $plugins = null,
    ) {
        $registered = [];
        foreach ($types as $type) {
            if (isset($registered[$type->name()]) || $type->maxInstances() < 1 || $type->maxInstances() > 10) {
                throw new \LogicException('Invalid or duplicate dynamic block type: '.$type->name());
            }
            $registered[$type->name()] = $type;
        }
        $this->types = $registered;
        $this->renderers = $renderers;
    }

    public function normalize(string $name, array $settings): array
    {
        return ($this->types[$name] ?? throw new UserFacingError('This content block is not available: '.$name))->normalize($settings);
    }

    public function maxInstances(string $name): int
    {
        return ($this->types[$name] ?? throw new UserFacingError('This content block is not available: '.$name))->maxInstances();
    }

    public function validateInstances(array $instances): void
    {
        $counts = [];
        $paginated = 0;
        foreach ($instances as $instance) {
            $name = $instance['name'];
            $type = $this->types[$name] ?? throw new UserFacingError('This content block is not available: '.$name);
            $counts[$name] = ($counts[$name] ?? 0) + 1;
            if ($counts[$name] > $type->maxInstances()) {
                throw new UserFacingError('This document contains too many instances of '.$name.'.');
            }
            if ($type instanceof PaginatedBlockType && $type->hasPagination($instance['settings']) && ++$paginated > 1) {
                throw new UserFacingError('Use at most one paginated content block per page. Turn off pagination on the other feeds.');
            }
        }
    }

    public function hasPagination(array $document): bool
    {
        if ('dynamicBlock' === ($document['type'] ?? null)) {
            $name = $document['attrs']['name'];
            $type = $this->types[$name] ?? null;
            if ($type instanceof PaginatedBlockType && $this->enabled($type) && $type->hasPagination($type->normalize($document['attrs']['settings'] ?? []))) {
                return true;
            }
        }
        foreach ($document['content'] ?? [] as $child) {
            if ($this->hasPagination($child)) {
                return true;
            }
        }

        return false;
    }

    private function enabled(DynamicBlockType $type): bool
    {
        return !$type instanceof PluginContribution || ($this->plugins?->isEnabled($type->pluginId()) ?? false);
    }

    public function present(string $name, array $settings, array $context): ?BlockPresentation
    {
        if (!isset($this->types[$name]) || !$this->enabled($this->types[$name])) {
            return null;
        }
        // Renderers can query content and depend on DocumentFormat themselves.
        // Resolve them only while rendering, after normalization services exist.
        $views = [];
        foreach ($this->renderers as $renderer) {
            if (!isset($this->types[$renderer->name()]) || isset($views[$renderer->name()])) {
                throw new \LogicException('Missing or duplicate dynamic block type for renderer: '.$renderer->name());
            }
            $views[$renderer->name()] = $renderer;
        }

        return isset($views[$name]) ? $views[$name]->present($this->normalize($name, $settings), $context) : null;
    }
}
