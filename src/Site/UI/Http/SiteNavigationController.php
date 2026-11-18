<?php

declare(strict_types=1);

namespace App\Site\UI\Http;

use App\Site\Contracts\NavigationTargets;
use App\Site\Contracts\SettingsConflict;
use App\Site\Contracts\SiteConfiguration;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Csrf\CsrfTokenManagerInterface;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/site/navigation')]
final class SiteNavigationController extends AbstractController
{
    public function __construct(
        private readonly SiteConfiguration $configuration,
        private readonly NavigationTargets $targets,
        private readonly CsrfTokenManagerInterface $csrf,
    ) {
    }

    #[Route('', name: 'admin_site_navigation', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('@site/navigation.html.twig', [
            'navigation_config' => [
                'site' => $this->configuration->get(),
                'targets' => $this->targets->all(),
                'csrf' => $this->csrf->getToken('site_navigation')->getValue(),
                'saveUrl' => $this->generateUrl('admin_site_navigation_save'),
                'createPageUrl' => $this->generateUrl('admin_editor_new'),
                'siteUrl' => $this->generateUrl('app_home'),
            ],
        ], new Response(headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('', name: 'admin_site_navigation_save', methods: ['PUT'], format: 'json')]
    public function save(Request $request, #[MapRequestPayload] SiteSettingsPayload $payload): JsonResponse
    {
        if (!$this->isCsrfTokenValid('site_navigation', $request->headers->get('X-CSRF-Token'))) {
            throw $this->createAccessDeniedException('Reload this screen before saving navigation.');
        }

        try {
            return $this->json($this->configuration->save($payload->version, $payload->homepageId, $payload->items), headers: ['Cache-Control' => 'no-store']);
        } catch (SettingsConflict $error) {
            return $this->json(['message' => $error->getMessage()], 409, ['Cache-Control' => 'no-store']);
        } catch (\DomainException $error) {
            return $this->json(['message' => $error->getMessage()], 422, ['Cache-Control' => 'no-store']);
        }
    }
}
