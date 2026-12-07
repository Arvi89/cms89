<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Http;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Application\ThemeAreaConfiguration;
use Cms89\Cms\Themes\Application\ThemeManager;
use Cms89\Cms\Themes\Application\ThemeSidebarConfiguration;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeConflict;
use Cms89\Cms\Themes\Contracts\ThemeMissing;
use Cms89\Cms\Themes\UI\Form\SidebarVariationType;
use Cms89\Cms\Themes\UI\SidebarWorkspace;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\ClickableInterface;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Constraints as Assert;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/appearance/{id}/sidebars', requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*', 'variation' => '[a-f0-9]{32}'])]
final class SidebarVariationController extends AbstractController
{
    public function __construct(
        private readonly ThemeCatalog $themes,
        private readonly ThemeManager $manager,
        private readonly ThemeSidebarConfiguration $configuration,
        private readonly ThemeAreaConfiguration $areas,
        private readonly FormFactoryInterface $forms,
        private readonly SidebarWorkspace $workspace,
    ) {
    }

    #[Route('', name: 'admin_theme_variations', methods: ['GET', 'POST'])]
    public function index(string $id, Request $request): Response
    {
        $theme = $this->theme($id);
        $state = $this->manager->state();
        $regions = [];
        foreach (ThemeSidebarConfiguration::policies($theme) as $area => $policy) {
            if ($policy['allowVariations']) {
                $regions[$area] = $theme->areas[$area]['label'];
            }
        }
        $form = [] !== $regions
            ? $this->createForm(SidebarVariationType::class, ['name' => '', 'copyDefault' => true, 'version' => $state->version, ...(count($regions) > 1 ? ['area' => array_key_first($regions)] : [])], ['regions' => $regions]) : null;
        if (null === $form && $request->isMethod('POST')) {
            throw $this->createNotFoundException('This theme does not allow reusable sidebars.');
        }
        $form?->handleRequest($request);
        $status = $form?->isSubmitted() ? 422 : 200;
        if ($form?->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            $area = $data['area'] ?? array_key_first($regions);
            $blocks = [];
            if ($data['copyDefault']) {
                $blocks = $this->areas->resolve($theme, $state->areasById[$id] ?? [])[$area];
                foreach ($blocks as &$block) {
                    $block['id'] = bin2hex(random_bytes(16));
                }
                unset($block);
            }
            try {
                $variation = bin2hex(random_bytes(16));
                $this->manager->saveVariation($id, $variation, $data['name'], $blocks, (int) $data['version'], $area);
                $this->addFlash('success', 'Sidebar created. Arrange its blocks and choose where it appears below.');

                return $this->redirectToRoute('admin_theme_areas', ['id' => $id, 'variation' => $variation], 303);
            } catch (ThemeConflict|UserFacingError $error) {
                $form->addError(new FormError($error->getMessage()));
                $status = $error instanceof ThemeConflict ? 409 : 422;
            }
        }
        $variations = $this->configuration->resolve($theme, $state->variationsById[$id] ?? []);
        $active = $state->activeId === $id ? $this->configuration->resolve($theme, $state->activeVariations) : [];
        $cards = [];
        foreach ($variations as $variation) {
            $key = $variation['id'];
            $rename = $this->forms->createNamed('sidebar_rename_'.$key, SidebarVariationType::class, ['name' => $variation['name'], 'version' => $state->version], [
                'creating' => false, 'action' => $this->generateUrl('admin_theme_variation_rename', ['id' => $id, 'variation' => $key]),
            ]);
            $cards[] = [...$variation, 'applied' => isset($active[$key]), 'pending' => ($active[$key] ?? null) !== $variation,
                'rename_form' => $rename->createView(), 'remove_form' => $this->removeForm($id, $key, $state->version)->createView()];
        }

        return $this->render('@themes/variations.html.twig', [
            ...$this->workspace->view($theme, $state),
            'theme' => $theme, 'form' => $form, 'variations' => $cards,
        ], $this->response($status));
    }

    #[Route('/assignments', name: 'admin_theme_sidebar_assignments', methods: ['POST'])]
    public function assignments(string $id, Request $request): Response
    {
        $theme = $this->theme($id);
        $state = $this->manager->state();
        $form = $this->workspace->assignmentsForm($theme, $state);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            return $this->failure('Choose an available sidebar for each kind of content and reload before trying again.', 422, $id);
        }
        $data = $form->getData();
        $version = (int) $data['version'];
        $returnTo = $data['returnTo'];
        $variation = $data['variation'] ?: null;
        $region = $data['region'] ?: null;
        if (null !== $variation && !isset($this->configuration->resolve($theme, $state->variationsById[$id] ?? [])[$variation])) {
            throw $this->createNotFoundException('This sidebar is no longer available.');
        }
        if (null !== $region && !isset(ThemeSidebarConfiguration::policies($theme)[$region])) {
            throw $this->createNotFoundException('Choose a sidebar region provided by this theme.');
        }
        unset($data['version'], $data['returnTo'], $data['variation'], $data['region']);
        $publish = $form->has('publish') ? $form->get('publish') : null;
        $publishing = $publish instanceof ClickableInterface && $publish->isClicked();
        try {
            if ($publishing) {
                $this->manager->publishSidebars($id, $version, $data);
            } else {
                $this->manager->saveSidebarAssignments($id, $data, $version);
            }
        } catch (ThemeConflict|UserFacingError $error) {
            return $this->failure($error->getMessage(), $error instanceof ThemeConflict ? 409 : 422, $id);
        }
        $this->addFlash('success', $publishing
            ? 'Sidebar changes published. Pages following these rules update automatically; your other design drafts are kept.'
            : ($state->activeId === $id ? 'Sidebar assignments saved. Publish sidebars to update the website; individual page exceptions are kept.' : 'Sidebar assignments saved for preview. Activate this theme from Design when the whole design is ready.'));

        return $this->redirectToRoute('areas' === $returnTo ? 'admin_theme_areas' : 'admin_theme_variations', ['id' => $id, ...('areas' === $returnTo ? ['variation' => $variation, 'sidebar' => null === $variation ? 1 : null, 'region' => null === $variation ? $region : null] : [])], 303);
    }

    #[Route('/{variation}/rename', name: 'admin_theme_variation_rename', methods: ['POST'])]
    public function rename(string $id, string $variation, Request $request): Response
    {
        $theme = $this->theme($id);
        $state = $this->manager->state();
        $current = $this->configuration->resolve($theme, $state->variationsById[$id] ?? [])[$variation] ?? throw $this->createNotFoundException();
        $form = $this->forms->createNamed('sidebar_rename_'.$variation, SidebarVariationType::class, ['name' => $current['name'], 'version' => $state->version], ['creating' => false]);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            return $this->failure('Use a name of one to eighty characters and reload before trying again.', 422, $id);
        }
        $data = $form->getData();
        try {
            $this->manager->saveVariation($id, $variation, $data['name'], $current['blocks'], (int) $data['version'], $current['area']);
        } catch (ThemeConflict|UserFacingError $error) {
            return $this->failure($error->getMessage(), $error instanceof ThemeConflict ? 409 : 422, $id);
        }
        $this->addFlash('success', 'Sidebar renamed in your draft.');

        return $this->redirectToRoute('admin_theme_variations', ['id' => $id], 303);
    }

    #[Route('/{variation}/remove', name: 'admin_theme_variation_remove', methods: ['POST'])]
    public function remove(string $id, string $variation, Request $request): Response
    {
        $theme = $this->theme($id);
        $state = $this->manager->state();
        $form = $this->removeForm($id, $variation, $state->version);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            throw $this->createAccessDeniedException('Reload sidebar variations before trying again.');
        }
        try {
            $this->manager->removeVariation($id, $variation, (int) $form->get('version')->getData());
        } catch (ThemeConflict|UserFacingError $error) {
            return $this->failure($error->getMessage(), $error instanceof ThemeConflict ? 409 : 422, $id);
        }
        $this->addFlash('success', 'Sidebar removed from your draft. Affected content will inherit its defaults when you publish or apply this design.');

        return $this->redirectToRoute('admin_theme_variations', ['id' => $id], 303);
    }

    private function theme(string $id): Theme
    {
        try {
            $theme = $this->themes->get($id);
        } catch (ThemeMissing) {
            throw $this->createNotFoundException();
        }
        if ([] === ThemeSidebarConfiguration::policies($theme)) {
            throw $this->createNotFoundException('This theme does not provide a configurable sidebar.');
        }

        return $theme;
    }

    private function removeForm(string $id, string $variation, int $version): FormInterface
    {
        return $this->forms->createNamedBuilder('sidebar_remove_'.$variation, FormType::class, ['version' => $version], [
            'action' => $this->generateUrl('admin_theme_variation_remove', ['id' => $id, 'variation' => $variation]), 'csrf_token_id' => 'sidebar_remove_'.$variation,
        ])->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]])->getForm();
    }

    private function failure(string $message, int $status, string $id): Response
    {
        return $this->render('@themes/conflict.html.twig', ['message' => $message, 'return_url' => $this->generateUrl('admin_theme_variations', ['id' => $id]), 'return_label' => 'Return to Sidebars'], $this->response($status));
    }

    private function response(int $status = 200): Response
    {
        return new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']);
    }
}
