<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Http;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Shared\Http\EditorOriginQuery;
use Cms89\Cms\Site\Application\NavigationTargets;
use Cms89\Cms\Site\Contracts\NavigationTarget;
use Cms89\Cms\Site\Contracts\SettingsConflict;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryParameter;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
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
    public function index(
        Request $request,
        #[MapQueryParameter(flags: \FILTER_NULL_ON_FAILURE, options: ['regexp' => '/\A[a-f0-9]{32}\z/'])]
        ?string $homepageCandidate = null,
        #[MapQueryParameter(flags: \FILTER_NULL_ON_FAILURE, options: ['regexp' => '/\A[a-f0-9]{32}\z/'])]
        ?string $menuCandidate = null,
        #[MapQueryString(key: 'back', validationFailedStatusCode: 400)]
        EditorOriginQuery $back = new EditorOriginQuery(),
    ): Response {
        $site = $this->configuration->get();
        $targets = $this->targets->all();
        $publishedPages = array_filter($targets, static fn (NavigationTarget $target): bool => 'page' === $target->type && 'published' === $target->status && null !== $target->url);
        $homepageCandidateMessage = null;
        if ($request->query->has('homepageCandidate')) {
            $publishedIds = array_column($publishedPages, 'id');
            if (!in_array($homepageCandidate, $publishedIds, true)) {
                $homepageCandidate = null;
                $homepageCandidateMessage = 'That page is unavailable as a homepage. Choose a published page.';
            } elseif (in_array($site->homepageId, $publishedIds, true)) {
                if ($homepageCandidate !== $site->homepageId) {
                    $homepageCandidateMessage = 'The site already has a homepage. The saved homepage is still selected.';
                }
                $homepageCandidate = null;
            }
        }
        $menuPage = $request->query->has('menuCandidate')
            ? array_find($publishedPages, static fn (NavigationTarget $target): bool => $target->id === $menuCandidate && $target->selectable)
            : null;

        return $this->render('@site/navigation.html.twig', [
            'navigation_config' => [
                'site' => $site,
                'targets' => $targets,
                'homepageCandidate' => $homepageCandidate,
                'homepageCandidateMessage' => $homepageCandidateMessage,
                'menuCandidate' => $menuPage?->id,
                'menuCandidateMessage' => $request->query->has('menuCandidate') && null === $menuPage ? 'That page is unavailable. Choose a published page to add to the live menu.' : null,
                'menuCandidateEditUrl' => null === $menuPage ? null : $this->generateUrl('admin_editor_edit', ['id' => $menuPage->id, ...$back->parameters()]),
                'csrf' => $this->csrf->getToken('site_navigation')->getValue(),
                'saveUrl' => $this->generateUrl('admin_site_navigation_save'),
                'createPageUrl' => $this->generateUrl('admin_editor_new'),
                'siteUrl' => $this->generateUrl('cms89_home'),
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
        } catch (UserFacingError $error) {
            return $this->json(['message' => $error->getMessage()], 422, ['Cache-Control' => 'no-store']);
        }
    }
}
