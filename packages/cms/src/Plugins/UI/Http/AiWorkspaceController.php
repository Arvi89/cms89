<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\UI\Http;

use Cms89\Cms\Plugins\Contracts\AiModerationSubject;
use Cms89\Cms\Plugins\Contracts\AiProviderSettingsType;
use Cms89\Cms\Plugins\Contracts\AiUsageDefinition;
use Cms89\Cms\Plugins\Contracts\AiUsageProvider;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Plugins\Contracts\SharedAiSettings;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
final class AiWorkspaceController extends AbstractController
{
    /**
     * @param iterable<AiModerationSubject> $subjects
     * @param iterable<AiUsageProvider>     $providers
     */
    public function __construct(
        private readonly PluginManager $plugins,
        #[AutowireIterator('app.ai_moderation_subject')] private readonly iterable $subjects,
        #[AutowireIterator('app.plugin_ai_usage')] private readonly iterable $providers,
        private readonly ?SharedAiSettings $ai = null,
    ) {
    }

    #[Route('/admin/ai', name: 'admin_ai_settings', methods: ['GET'])]
    public function index(): Response
    {
        $configuration = $this->ai?->configuration();
        $keys = [];
        foreach (AiProviderSettingsType::PROVIDERS as $name => $id) {
            $keys[$id] = ['name' => $name, 'saved' => null !== $configuration && $this->ai->hasKey($id, $configuration)];
        }

        $definitions = [];
        foreach ($this->subjects as $subject) {
            $id = $subject->pluginId();
            $definitions[$id] = new AiUsageDefinition($id, 'Advice on pending submissions');
        }
        foreach ($this->providers as $provider) {
            $usage = $provider->aiUsage();
            $definitions[$usage->pluginId] = $usage;
        }
        $usages = [];
        foreach ($definitions as $usage) {
            $plugin = $this->plugins->get($usage->pluginId);
            $status = match (true) {
                !$plugin->enabled => 'Plugin disabled',
                null === $configuration => 'Shared keys unavailable',
                !$configuration->enabled => 'AI paused',
                !$keys[$configuration->provider]['saved'] => 'Shared key needed',
                'ai-moderation' === $plugin->id && !$configuration->automaticCommentsReady => 'Confirm shared settings for automatic checks',
                default => 'Configured',
            };
            $usages[] = [
                'id' => $plugin->id,
                'name' => $plugin->name,
                'description' => $usage->description,
                'status' => $status,
                'url' => $this->generateUrl($usage->settingsRoute ?? $plugin->settingsRoute ?? 'admin_plugins', $usage->routeParameters),
            ];
        }
        usort($usages, static fn (array $a, array $b): int => strnatcasecmp($a['name'], $b['name']));

        return $this->render('@plugins/ai_workspace.html.twig', [
            'usages' => $usages, 'providers' => $keys, 'configuration' => $configuration,
        ], new Response(headers: ['Cache-Control' => 'private, no-store', 'X-Robots-Tag' => 'noindex']));
    }
}
