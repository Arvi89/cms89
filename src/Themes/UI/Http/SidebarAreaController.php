<?php

declare(strict_types=1);

namespace App\Themes\UI\Http;

use App\Shared\Error\UserFacingError;
use App\Themes\Application\ThemeAreaConfiguration;
use App\Themes\Application\ThemeSidebarConfiguration;
use App\Themes\Contracts\SidebarBlockType;
use App\Themes\Contracts\SidebarBlockTypes;
use App\Themes\Contracts\Theme;
use App\Themes\Contracts\ThemeCatalog;
use App\Themes\Contracts\ThemeConflict;
use App\Themes\Contracts\ThemeManager;
use App\Themes\Contracts\ThemeMissing;
use App\Themes\Contracts\ThemeState;
use App\Themes\UI\Form\SidebarBlockSettingsType;
use App\Themes\UI\SidebarWorkspace;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Constraints as Assert;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/appearance/{id}/areas', requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*', 'area' => '[a-z][a-zA-Z0-9]*', 'block' => '[a-f0-9]{32}'])]
final class SidebarAreaController extends AbstractController
{
    public function __construct(
        private readonly ThemeCatalog $themes,
        private readonly ThemeManager $manager,
        private readonly ThemeAreaConfiguration $configuration,
        private readonly ThemeSidebarConfiguration $sidebars,
        private readonly SidebarBlockTypes $types,
        private readonly FormFactoryInterface $forms,
        private readonly SidebarWorkspace $workspace,
    ) {
    }

    #[Route('', name: 'admin_theme_areas', methods: ['GET'])]
    public function index(string $id, #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery()): Response
    {
        $theme = $this->theme($id);
        $state = $this->manager->state();
        $context = $this->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        $sidebarEditing = null !== $query->variation || $query->sidebar;
        $policies = ThemeSidebarConfiguration::policies($theme);
        $focusedArea = $query->region ?? array_key_first($policies);
        if ($sidebarEditing && ([] === $policies || ($query->sidebar && !isset($policies[$focusedArea]))
            || (null !== $context['variation'] && null !== $query->region && $query->region !== $context['variation']['area']))) {
            throw $this->createNotFoundException('Choose a sidebar region provided by this theme.');
        }
        $views = [];
        $available = [];
        foreach ($this->types->all() as $type) {
            $available[$type->name()] = $type;
        }
        foreach ($theme->areas as $area => $definition) {
            if (!array_key_exists($area, $areas) || ($query->sidebar && $area !== $focusedArea)) {
                continue;
            }
            $blocks = [];
            foreach ($areas[$area] as $placement) {
                $block = $placement['id'];
                $blocks[] = [
                    ...$placement,
                    'label' => $this->types->get($placement['type'])->label(),
                    'remove_form' => $this->actionForm('remove', $id, $area, $block, $state->version, $query)->createView(),
                    'up_form' => $this->actionForm('up', $id, $area, $block, $state->version, $query)->createView(),
                    'down_form' => $this->actionForm('down', $id, $area, $block, $state->version, $query)->createView(),
                ];
            }
            $allowed = [];
            foreach ($definition['allowedBlocks'] as $type) {
                if (isset($available[$type])) {
                    $allowed[$type] = $available[$type]->label();
                }
            }
            $views[$area] = [...$definition, 'blocks' => $blocks, 'allowed' => $allowed];
        }

        return $this->render('@themes/areas.html.twig', [
            ...([] !== $policies ? $this->workspace->view($theme, $state, $context['variation'], 'areas', $query->region) : []),
            'theme' => $theme, 'state' => $state, 'areas' => $views, 'sidebar_editing' => $sidebarEditing, 'sidebar_region_query' => $query->region,
            'variation' => $context['variation'],
            'has_saved_changes' => $state->activeId === $id && (null === $context['variation']
                ? $areas !== $this->configuration->resolve($theme, $state->activeAreas)
                : ($state->activeVariations[$query->variation] ?? null) !== $context['variation']),
        ], $this->response());
    }

    #[Route('/{area}/new/{type}', name: 'admin_theme_area_add', methods: ['GET', 'POST'], requirements: ['type' => '[a-z][a-zA-Z0-9]*(?:\\.[a-z][a-zA-Z0-9]*)+'])]
    public function add(string $id, string $area, string $type, Request $request, #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery()): Response
    {
        $theme = $this->theme($id);
        $definition = $this->area($theme, $area);
        $this->ensureSidebarContext($theme, $area, $query);
        if (!in_array($type, $definition['allowedBlocks'], true)) {
            throw $this->createNotFoundException('This block is not allowed in this area.');
        }

        try {
            $definition = $this->types->get($type);
        } catch (UserFacingError) {
            throw $this->createNotFoundException('This block is not available.');
        }

        return $this->settings($theme, $area, $definition, null, $request, $query);
    }

    #[Route('/{area}/{block}/edit', name: 'admin_theme_area_edit', methods: ['GET', 'POST'])]
    public function edit(string $id, string $area, string $block, Request $request, #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery()): Response
    {
        $theme = $this->theme($id);
        $this->area($theme, $area);
        $this->ensureSidebarContext($theme, $area, $query);
        $state = $this->manager->state();
        $context = $this->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        $this->availableArea($areas, $area);
        $placement = $areas[$area][$this->blockIndex($areas[$area], $block)];

        return $this->settings($theme, $area, $this->types->get($placement['type']), $block, $request, $query);
    }

    #[Route('/{area}/{block}/{action}', name: 'admin_theme_area_action', methods: ['POST'], requirements: ['action' => 'remove|up|down'])]
    public function action(string $id, string $area, string $block, string $action, Request $request, #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery()): Response
    {
        $theme = $this->theme($id);
        $this->area($theme, $area);
        $this->ensureSidebarContext($theme, $area, $query);
        $state = $this->manager->state();
        $form = $this->actionForm($action, $id, $area, $block, $state->version, $query);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            throw $this->createAccessDeniedException('Reload the theme areas before trying this action.');
        }
        $context = $this->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        $this->availableArea($areas, $area);
        $index = $this->blockIndex($areas[$area], $block);
        if ('remove' === $action) {
            array_splice($areas[$area], $index, 1);
        } else {
            $destination = $index + ('up' === $action ? -1 : 1);
            if (isset($areas[$area][$destination])) {
                [$areas[$area][$index], $areas[$area][$destination]] = [$areas[$area][$destination], $areas[$area][$index]];
            }
        }
        try {
            $this->save($theme, $areas, (int) $form->get('version')->getData(), $context['variation']);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        } catch (ThemeConflict|UserFacingError $error) {
            return $this->failure($error);
        }
        $this->addFlash('success', 'Blocks saved to your draft.');

        return $this->redirectToRoute('admin_theme_areas', ['id' => $id, 'variation' => $query->variation, 'sidebar' => $query->sidebar ? 1 : null, 'region' => $query->region], 303);
    }

    #[Route('/{area}/reorder', name: 'admin_theme_area_reorder', methods: ['POST'], format: 'json')]
    public function reorder(string $id, string $area, Request $request, #[MapRequestPayload] SidebarAreaOrder $payload, #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery()): JsonResponse
    {
        if (!$this->isCsrfTokenValid('theme_area_reorder_'.$id.'_'.$area.(null === $query->variation ? '' : '_'.$query->variation), $request->headers->get('X-CSRF-TOKEN'))) {
            throw $this->createAccessDeniedException('Reload the theme areas before trying this action.');
        }
        $theme = $this->theme($id);
        $this->area($theme, $area);
        $this->ensureSidebarContext($theme, $area, $query);
        $state = $this->manager->state();
        $context = $this->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        $this->availableArea($areas, $area);
        $byId = array_column($areas[$area], null, 'id');
        $expected = array_keys($byId);
        $received = $payload->order;
        sort($expected);
        sort($received);
        if (!array_is_list($payload->order) || $expected !== $received) {
            return $this->json(['message' => 'The block order must contain every block exactly once.'], 422, ['Cache-Control' => 'private, no-store']);
        }
        $areas[$area] = array_map(static fn (string $block): array => $byId[$block], $payload->order);
        try {
            $updated = $this->save($theme, $areas, $payload->version, $context['variation']);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        } catch (ThemeConflict|UserFacingError $error) {
            return $this->json(['message' => $error->getMessage()], $error instanceof ThemeConflict ? 409 : 422, ['Cache-Control' => 'private, no-store']);
        }

        return $this->json(['version' => $updated->version], headers: ['Cache-Control' => 'private, no-store']);
    }

    private function settings(Theme $theme, string $area, SidebarBlockType $type, ?string $block, Request $request, ThemeAreaQuery $query): Response
    {
        $variationId = $query->variation;
        $sidebar = $query->sidebar;
        $state = $this->manager->state();
        $context = $this->context($theme, $state, $variationId);
        $areas = $context['areas'];
        $this->availableArea($areas, $area);
        $index = null === $block ? null : $this->blockIndex($areas[$area], $block);
        $settings = null === $index ? $type->defaults() : $areas[$area][$index]['settings'];
        $form = $this->createForm(SidebarBlockSettingsType::class, [...$settings, 'version' => $state->version], ['fields' => $type->fields()]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $settings = $form->getData();
            $version = (int) $settings['version'];
            unset($settings['version']);
            try {
                if (null === $index) {
                    if (count($areas[$area]) >= $theme->areas[$area]['maxBlocks']) {
                        throw new UserFacingError('This area is full. Remove a block before adding another.');
                    }
                    $areas[$area][] = ['id' => bin2hex(random_bytes(16)), 'type' => $type->name(), 'settings' => $settings];
                } else {
                    $areas[$area][$index]['settings'] = $settings;
                }
                $this->save($theme, $areas, $version, $context['variation']);
                $this->addFlash('success', isset(ThemeSidebarConfiguration::policies($theme)[$area]) && $state->activeId === $theme->id ? 'Block saved. Publish sidebars from the block list when ready.' : 'Block saved for preview. Apply the saved design when ready.');

                return $this->redirectToRoute('admin_theme_areas', ['id' => $theme->id, 'variation' => $variationId, 'sidebar' => $sidebar ? 1 : null, 'region' => $query->region], 303);
            } catch (ThemeMissing) {
                throw $this->createNotFoundException();
            } catch (ThemeConflict|UserFacingError $error) {
                $status = $error instanceof ThemeConflict ? 409 : 422;
                $form->addError(new FormError($error->getMessage()));
            }
        }

        return $this->render('@themes/area_block.html.twig', [
            'theme' => $theme, 'area_id' => $area, 'area' => $theme->areas[$area], 'sidebar_multi' => count(ThemeSidebarConfiguration::policies($theme)) > 1,
            'variation' => $context['variation'], 'sidebar_editing' => null !== $variationId || $sidebar, 'sidebar_query' => $sidebar ? 1 : null, 'sidebar_region_query' => $query->region, 'block_type' => $type, 'editing' => null !== $block, 'form' => $form,
        ], $this->response($status));
    }

    private function theme(string $id): Theme
    {
        try {
            return $this->themes->get($id);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        }
    }

    private function ensureSidebarContext(Theme $theme, string $area, ThemeAreaQuery $query): void
    {
        $policies = ThemeSidebarConfiguration::policies($theme);
        if ((null !== $query->region && ($query->region !== $area || !isset($policies[$area])))
            || ($query->sidebar && (!isset($policies[$area]) || $area !== ($query->region ?? array_key_first($policies))))) {
            throw $this->createNotFoundException('Choose an area offered by this sidebar.');
        }
    }

    private function area(Theme $theme, string $area): array
    {
        return $theme->areas[$area] ?? throw $this->createNotFoundException();
    }

    private function blockIndex(array $blocks, string $id): int
    {
        foreach ($blocks as $index => $block) {
            if ($block['id'] === $id) {
                return $index;
            }
        }
        throw $this->createNotFoundException();
    }

    private function actionForm(string $action, string $id, string $area, string $block, int $version, ThemeAreaQuery $query): FormInterface
    {
        $variation = $query->variation;
        $sidebar = $query->sidebar;
        $name = 'theme_area_'.$action.'_'.$block.(null === $variation ? '' : '_'.$variation);

        return $this->forms->createNamedBuilder($name, FormType::class, ['version' => $version], [
            'action' => $this->generateUrl('admin_theme_area_action', ['id' => $id, 'area' => $area, 'block' => $block, 'action' => $action, 'variation' => $variation, 'sidebar' => $sidebar ? 1 : null, 'region' => $query->region]),
            'method' => 'POST', 'csrf_token_id' => $name,
        ])->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]])->getForm();
    }

    private function failure(ThemeConflict|UserFacingError $error): Response
    {
        return $this->render('@themes/conflict.html.twig', ['message' => $error->getMessage()], $this->response($error instanceof ThemeConflict ? 409 : 422));
    }

    private function context(Theme $theme, ThemeState $state, ?string $variation): array
    {
        if (null === $variation) {
            return ['areas' => $this->configuration->resolve($theme, $state->areasById[$theme->id] ?? []), 'variation' => null];
        }
        $current = $this->sidebars->resolve($theme, $state->variationsById[$theme->id] ?? [])[$variation] ?? throw $this->createNotFoundException('This sidebar variation is unavailable.');

        return ['areas' => [$current['area'] => $current['blocks']], 'variation' => $current];
    }

    private function availableArea(array $areas, string $area): void
    {
        if (!array_key_exists($area, $areas)) {
            throw $this->createNotFoundException('This variation belongs to a different area.');
        }
    }

    private function save(Theme $theme, array $areas, int $version, ?array $variation): ThemeState
    {
        return null === $variation
            ? $this->manager->saveAreas($theme->id, $areas, $version)
            : $this->manager->saveVariation($theme->id, $variation['id'], $variation['name'], $areas[$variation['area']], $version, $variation['area']);
    }

    private function response(int $status = 200): Response
    {
        return new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']);
    }
}
