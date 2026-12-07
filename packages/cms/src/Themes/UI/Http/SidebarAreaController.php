<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Http;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Application\RegisteredSidebarBlockTypes;
use Cms89\Cms\Themes\Application\ThemeManager;
use Cms89\Cms\Themes\Application\ThemeSidebarConfiguration;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeConflict;
use Cms89\Cms\Themes\Contracts\ThemeMissing;
use Cms89\Cms\Themes\UI\Form\SidebarBlockSettingsType;
use Cms89\Cms\Themes\UI\SidebarAreaDrafts;
use Cms89\Cms\Themes\UI\SidebarAreaPresenter;
use Cms89\Cms\Themes\UI\SidebarWorkspace;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/appearance/{id}/areas', requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*', 'area' => '[a-z][a-zA-Z0-9]*', 'block' => '[a-f0-9]{32}'])]
final class SidebarAreaController extends AbstractController
{
    public function __construct(
        private readonly ThemeCatalog $themes,
        private readonly ThemeManager $manager,
        private readonly RegisteredSidebarBlockTypes $types,
        private readonly SidebarAreaDrafts $drafts,
        private readonly SidebarAreaPresenter $presenter,
        private readonly SidebarWorkspace $workspace,
    ) {
    }

    #[Route('', name: 'admin_theme_areas', methods: ['GET'])]
    public function index(
        string $id,
        #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery(),
    ): Response {
        $theme = $this->theme($id);
        $state = $this->manager->state();
        $context = $this->drafts->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        $sidebarEditing = null !== $query->variation || $query->sidebar;
        $policies = ThemeSidebarConfiguration::policies($theme);
        $focusedArea = $query->region ?? array_key_first($policies);
        if ($sidebarEditing && ([] === $policies || ($query->sidebar && !isset($policies[$focusedArea]))
            || (null !== $context['variation'] && null !== $query->region && $query->region !== $context['variation']['area']))) {
            throw $this->createNotFoundException('Choose a sidebar region provided by this theme.');
        }
        $views = $this->presenter->areas($theme, $areas, $state->version, $query, $query->sidebar ? $focusedArea : null);

        return $this->render('@themes/areas.html.twig', [
            ...([] !== $policies ? $this->workspace->view($theme, $state, $context['variation'], 'areas', $query->region) : []),
            'theme' => $theme, 'state' => $state, 'areas' => $views, 'sidebar_editing' => $sidebarEditing, 'sidebar_region_query' => $query->region,
            'variation' => $context['variation'],
            'has_saved_changes' => $this->drafts->hasSavedChanges($theme, $state, $context, $query->variation),
        ], $this->response());
    }

    #[Route('/{area}/new/{type}', name: 'admin_theme_area_add', methods: ['GET', 'POST'], requirements: ['type' => '[a-z][a-zA-Z0-9]*(?:\\.[a-z][a-zA-Z0-9]*)+'])]
    public function add(
        string $id,
        string $area,
        string $type,
        Request $request,
        #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery(),
    ): Response {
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
    public function edit(
        string $id,
        string $area,
        string $block,
        Request $request,
        #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery(),
    ): Response {
        $theme = $this->theme($id);
        $this->area($theme, $area);
        $this->ensureSidebarContext($theme, $area, $query);
        $state = $this->manager->state();
        $context = $this->drafts->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        SidebarAreaDrafts::requireArea($areas, $area);
        $placement = $areas[$area][SidebarAreaDrafts::blockIndex($areas[$area], $block)];

        return $this->settings($theme, $area, $this->types->get($placement['type']), $block, $request, $query);
    }

    #[Route('/{area}/{block}/{action}', name: 'admin_theme_area_action', methods: ['POST'], requirements: ['action' => 'remove|up|down'])]
    public function action(
        string $id,
        string $area,
        string $block,
        string $action,
        Request $request,
        #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery(),
    ): Response {
        $theme = $this->theme($id);
        $this->area($theme, $area);
        $this->ensureSidebarContext($theme, $area, $query);
        $state = $this->manager->state();
        $form = $this->presenter->actionForm($action, $id, $area, $block, $state->version, $query);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            throw $this->createAccessDeniedException('Reload the theme areas before trying this action.');
        }
        $context = $this->drafts->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        SidebarAreaDrafts::requireArea($areas, $area);
        $index = SidebarAreaDrafts::blockIndex($areas[$area], $block);
        if ('remove' === $action) {
            array_splice($areas[$area], $index, 1);
        } else {
            $destination = $index + ('up' === $action ? -1 : 1);
            if (isset($areas[$area][$destination])) {
                [$areas[$area][$index], $areas[$area][$destination]] = [$areas[$area][$destination], $areas[$area][$index]];
            }
        }
        try {
            $this->drafts->save($theme, $areas, (int) $form->get('version')->getData(), $context['variation']);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        } catch (ThemeConflict|UserFacingError $error) {
            return $this->failure($error);
        }
        $this->addFlash('success', 'Blocks saved to your draft.');

        return $this->redirectToRoute('admin_theme_areas', ['id' => $id, 'variation' => $query->variation, 'sidebar' => $query->sidebar ? 1 : null, 'region' => $query->region], 303);
    }

    #[Route('/{area}/reorder', name: 'admin_theme_area_reorder', methods: ['POST'], format: 'json')]
    public function reorder(
        string $id,
        string $area,
        Request $request,
        #[MapRequestPayload] SidebarAreaOrder $payload,
        #[MapQueryString(validationFailedStatusCode: 400)] ThemeAreaQuery $query = new ThemeAreaQuery(),
    ): JsonResponse {
        if (!$this->isCsrfTokenValid('theme_area_reorder_'.$id.'_'.$area.(null === $query->variation ? '' : '_'.$query->variation), $request->headers->get('X-CSRF-TOKEN'))) {
            throw $this->createAccessDeniedException('Reload the theme areas before trying this action.');
        }
        $theme = $this->theme($id);
        $this->area($theme, $area);
        $this->ensureSidebarContext($theme, $area, $query);
        $state = $this->manager->state();
        $context = $this->drafts->context($theme, $state, $query->variation);
        $areas = $context['areas'];
        SidebarAreaDrafts::requireArea($areas, $area);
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
            $updated = $this->drafts->save($theme, $areas, $payload->version, $context['variation']);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        } catch (ThemeConflict|UserFacingError $error) {
            return $this->json(['message' => $error->getMessage()], $error instanceof ThemeConflict ? 409 : 422, ['Cache-Control' => 'private, no-store']);
        }

        return $this->json(['version' => $updated->version], headers: ['Cache-Control' => 'private, no-store']);
    }

    private function settings(
        Theme $theme,
        string $area,
        SidebarBlockType $type,
        ?string $block,
        Request $request,
        ThemeAreaQuery $query,
    ): Response {
        $variationId = $query->variation;
        $sidebar = $query->sidebar;
        $state = $this->manager->state();
        $context = $this->drafts->context($theme, $state, $variationId);
        $areas = $context['areas'];
        SidebarAreaDrafts::requireArea($areas, $area);
        $index = null === $block ? null : SidebarAreaDrafts::blockIndex($areas[$area], $block);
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
                $this->drafts->save($theme, $areas, $version, $context['variation']);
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

    private function failure(ThemeConflict|UserFacingError $error): Response
    {
        return $this->render('@themes/conflict.html.twig', ['message' => $error->getMessage()], $this->response($error instanceof ThemeConflict ? 409 : 422));
    }

    private function response(int $status = 200): Response
    {
        return new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']);
    }
}
