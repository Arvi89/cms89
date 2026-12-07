<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\UI\Http;

use Cms89\Cms\Plugins\Contracts\AiProviderSettingsType;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
final class AiWorkspaceController extends AbstractController
{
    public function __construct(private readonly PluginManager $plugins, private readonly AiUsages $ai)
    {
    }

    #[Route('/admin/ai', name: 'admin_ai_settings', methods: ['GET'])]
    public function index(): Response
    {
        $configuration = $this->ai->configuration();
        $keys = [];
        foreach (AiProviderSettingsType::PROVIDERS as $name => $id) {
            $keys[$id] = ['name' => $name, 'saved' => null !== $configuration && $this->ai->hasKey($id, $configuration)];
        }
        $status = $this->ai->status();

        $usages = [];
        foreach ($this->ai->definitions() as $usage) {
            $plugin = $this->plugins->get($usage->pluginId);
            $usageStatus = match (true) {
                !$plugin->enabled => 'Plugin disabled',
                AiUsages::UNAVAILABLE === $status => 'Shared keys unavailable',
                AiUsages::PAUSED === $status => 'AI paused',
                AiUsages::KEY_NEEDED === $status => 'API key needed',
                'ai-moderation' === $plugin->id && !$configuration?->automaticCommentsReady => 'Confirm shared settings for automatic checks',
                default => 'Configured',
            };
            // Plugins without settings of their own get no link: AI settings is already where they are configured.
            $route = $usage->settingsRoute ?? $plugin->settingsRoute;
            $usages[] = [
                'id' => $plugin->id,
                'name' => $plugin->name,
                'description' => $usage->description,
                'status' => $usageStatus,
                'url' => null === $route ? null : $this->generateUrl($route, $usage->routeParameters),
            ];
        }
        usort($usages, static fn (array $a, array $b): int => strnatcasecmp($a['name'], $b['name']));

        return $this->render('@plugins/ai_workspace.html.twig', [
            'usages' => $usages, 'providers' => $keys, 'configuration' => $configuration, 'status' => $status,
        ], new Response(headers: ['Cache-Control' => 'private, no-store', 'X-Robots-Tag' => 'noindex']));
    }
}
