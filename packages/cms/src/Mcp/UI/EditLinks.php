<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI;

use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

/**
 * Adds the admin editor address to page and post results, so an assistant can hand the
 * editor a link to review its draft. Stdio connections route against the site's own origin.
 */
final readonly class EditLinks
{
    private const array ROUTES = ['page' => 'admin_editor_edit', 'post' => 'admin_post_editor_edit'];

    public function __construct(private UrlGeneratorInterface $urls)
    {
    }

    /**
     * @param array<string, mixed> $item
     *
     * @return array<string, mixed>
     */
    public function item(array $item): array
    {
        $route = self::ROUTES[$item['type'] ?? ''] ?? null;
        if (null === $route || !is_string($item['id'] ?? null)) {
            return $item;
        }

        return [...$item, 'editUrl' => $this->urls->generate($route, ['id' => $item['id']], UrlGeneratorInterface::ABSOLUTE_URL)];
    }

    /**
     * @param array{items: list<array<string, mixed>>} $result
     *
     * @return array{items: list<array<string, mixed>>}
     */
    public function items(array $result): array
    {
        $result['items'] = array_map($this->item(...), $result['items']);

        return $result;
    }
}
