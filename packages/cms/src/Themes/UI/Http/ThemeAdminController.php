<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Http;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Application\ThemeAreaConfiguration;
use Cms89\Cms\Themes\Application\ThemeManager;
use Cms89\Cms\Themes\Application\ThemePreviewTargets;
use Cms89\Cms\Themes\Application\ThemeSidebarAssignments;
use Cms89\Cms\Themes\Application\ThemeSidebarConfiguration;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeConflict;
use Cms89\Cms\Themes\Contracts\ThemeDesign;
use Cms89\Cms\Themes\Contracts\ThemeMissing;
use Cms89\Cms\Themes\Contracts\ThemeState;
use Cms89\Cms\Themes\UI\Form\ThemeDesignType;
use Cms89\Cms\Themes\UI\Form\ThemeUploadType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Constraints as Assert;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/appearance')]
final class ThemeAdminController extends AbstractController
{
    public function __construct(
        private readonly ThemeCatalog $themes,
        private readonly ThemeManager $manager,
        private readonly FormFactoryInterface $forms,
        private readonly ThemePreviewTargets $previews,
        private readonly ThemeAreaConfiguration $areas,
        private readonly ThemeSidebarConfiguration $sidebars,
        private readonly ThemeSidebarAssignments $assignments,
    ) {
    }

    #[Route('', name: 'admin_themes', methods: ['GET'])]
    public function index(): Response
    {
        return $this->listing();
    }

    #[Route('/upload', name: 'admin_theme_upload', methods: ['POST'])]
    public function upload(Request $request): Response
    {
        $form = $this->uploadForm();
        $form->handleRequest($request);
        if ($form->isSubmitted() && $form->isValid()) {
            $archive = $form->get('archive')->getData();
            if (!$archive instanceof UploadedFile) {
                throw new BadRequestHttpException('Choose a theme ZIP file.');
            }
            try {
                $theme = $this->manager->install($archive->getPathname());
                $this->addFlash('success', $theme->name.' installed. Preview the design before activating it.');

                return $this->redirectToRoute('admin_theme_design', ['id' => $theme->id], 303);
            } catch (ThemeConflict|UserFacingError $error) {
                $form->addError(new FormError($error->getMessage()));
            }
        }

        return $this->listing($form, 422);
    }

    #[Route('/{id}/design', name: 'admin_theme_design', methods: ['GET', 'POST'], requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*'])]
    public function design(string $id, Request $request): Response
    {
        try {
            $theme = $this->themes->get($id);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        }
        $state = $this->manager->state();
        $controls = ThemeDesign::controls($theme);
        $settings = ThemeDesign::resolve($theme, $state->settingsById[$id] ?? []);
        $form = $this->createForm(ThemeDesignType::class, [...array_intersect_key($settings, $controls), 'version' => $state->version], ['controls' => $controls]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            $version = (int) $data['version'];
            unset($data['version']);
            try {
                $this->manager->saveSettings($id, $data, $version);
                $this->addFlash('success', 'Design saved for preview.');

                return $this->redirectToRoute('admin_theme_design', ['id' => $id], 303);
            } catch (ThemeConflict $error) {
                $status = 409;
                $form->addError(new FormError($error->getMessage()));
            } catch (ThemeMissing) {
                throw $this->createNotFoundException();
            } catch (UserFacingError $error) {
                $form->addError(new FormError($error->getMessage()));
            }
        }

        return $this->render('@themes/design.html.twig', [
            'theme' => $theme, 'state' => $state, 'form' => $form,
            'controls' => $controls, 'control_groups' => $this->controlGroups($controls),
            'has_saved_changes' => $this->hasSavedChanges($theme, $state),
            'preview_targets' => array_map(static function ($target) use ($id): array {
                $parts = explode('#', $target->url, 2);
                $url = $parts[0].(str_contains($parts[0], '?') ? '&' : '?').'theme_preview='.rawurlencode($id).(isset($parts[1]) ? '#'.$parts[1] : '');

                return ['id' => $target->id, 'label' => $target->label, 'url' => $url];
            }, $this->previews->all()),
            'activate_form' => $this->actionForm('theme_activate', 'admin_theme_activate', $id, $state->version),
        ], new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/{id}/activate', name: 'admin_theme_activate', methods: ['POST'], requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*'])]
    public function activate(string $id, Request $request): Response
    {
        return $this->action($id, $request, false);
    }

    #[Route('/{id}/remove', name: 'admin_theme_remove_confirm', methods: ['GET'], requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*'])]
    public function confirmRemoval(string $id): Response
    {
        try {
            $theme = $this->themes->get($id);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        }
        $state = $this->manager->state();
        if ($theme->bundled || $state->activeId === $id) {
            throw $this->createNotFoundException();
        }

        return $this->render('@themes/remove.html.twig', [
            'theme' => $theme,
            'remove_form' => $this->actionForm('theme_remove', 'admin_theme_remove', $id, $state->version),
        ], new Response(headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/{id}/remove', name: 'admin_theme_remove', methods: ['POST'], requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*'])]
    public function remove(string $id, Request $request): Response
    {
        return $this->action($id, $request, true);
    }

    private function action(string $id, Request $request, bool $remove): Response
    {
        $state = $this->manager->state();
        $form = $this->actionForm($remove ? 'theme_remove' : 'theme_activate', $remove ? 'admin_theme_remove' : 'admin_theme_activate', $id, $state->version);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            throw $this->createAccessDeniedException('Reload Appearance before trying this action.');
        }
        try {
            if ($remove) {
                $this->manager->remove($id, (int) $form->get('version')->getData());
                $this->addFlash('success', 'Theme removed. Your content is kept.');
            } else {
                $this->manager->activate($id, (int) $form->get('version')->getData());
                $this->addFlash('success', 'Theme applied. Your website now uses its saved design.');
            }
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        } catch (ThemeConflict $error) {
            return $this->render('@themes/conflict.html.twig', ['message' => $error->getMessage()], new Response(status: 409, headers: ['Cache-Control' => 'private, no-store']));
        } catch (UserFacingError $error) {
            return $this->render('@themes/conflict.html.twig', ['message' => $error->getMessage()], new Response(status: 422, headers: ['Cache-Control' => 'private, no-store']));
        }

        return $this->redirectToRoute('admin_themes', status: 303);
    }

    private function listing(?FormInterface $upload = null, int $status = 200): Response
    {
        $state = $this->manager->state();
        $themes = [];
        foreach ($this->themes->installed() as $theme) {
            $themes[$theme->id] = $theme;
        }
        $liveTheme = $themes[$state->activeId] ?? $themes['evergreen'] ?? null;
        if (null !== $liveTheme) {
            unset($themes[$liveTheme->id]);
        }

        return $this->render('@themes/index.html.twig', [
            'live_theme' => $liveTheme, 'themes' => $themes,
            'live_fallback' => null !== $liveTheme && $liveTheme->id !== $state->activeId,
            'has_saved_changes' => null !== $liveTheme && $this->hasSavedChanges($liveTheme, $state),
            'upload_form' => $upload ?? $this->uploadForm(),
        ], new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']));
    }

    private function hasSavedChanges(Theme $theme, ThemeState $state): bool
    {
        $id = $theme->id;
        if ($state->activeId !== $id) {
            return false;
        }
        $draftVariations = $this->sidebars->resolve($theme, $state->variationsById[$id] ?? []);
        $liveVariations = $this->sidebars->resolve($theme, $state->activeVariations);

        return ThemeDesign::resolve($theme, $state->settingsById[$id] ?? []) !== ThemeDesign::resolve($theme, $state->activeSettings)
            || $this->areas->resolve($theme, $state->areasById[$id] ?? []) !== $this->areas->resolve($theme, $state->activeAreas)
            || $draftVariations !== $liveVariations
            || $this->assignments->resolve($theme, $state->sidebarAssignmentsById[$id] ?? [], $draftVariations)
                !== $this->assignments->resolve($theme, $state->activeSidebarAssignments, $liveVariations);
    }

    private function controlGroups(array $controls): array
    {
        $groups = [];
        foreach ($controls as $name => $control) {
            $groups[$control['group']][$name] = $control['type'];
        }

        return $groups;
    }

    private function uploadForm(): FormInterface
    {
        return $this->createForm(ThemeUploadType::class, options: ['action' => $this->generateUrl('admin_theme_upload')]);
    }

    private function actionForm(string $name, string $route, string $id, int $version): FormInterface
    {
        return $this->forms->createNamedBuilder($name.'_'.$id, FormType::class, ['version' => $version], [
            'action' => $this->generateUrl($route, ['id' => $id]),
            'method' => 'POST', 'csrf_token_id' => $name.'_'.$id,
        ])->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]])->getForm();
    }
}
