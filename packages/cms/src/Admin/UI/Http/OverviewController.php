<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\UI\Http;

use Cms89\Cms\Admin\UI\WorkspaceActivity;
use Cms89\Cms\Publishing\Contracts\PublicationQueue;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryParameter;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class OverviewController extends AbstractController
{
    #[Route('/admin', name: 'admin_home', methods: ['GET'])]
    public function index(
        WorkspaceActivity $activity,
        PublicationQueue $queue,
        SiteNavigation $site,
        #[MapQueryParameter] string $view = 'recent',
    ): Response {
        $drafts = 'drafts' === $view;

        return $this->render('@cms/admin/overview.html.twig', [
            'activity' => $activity->overview($drafts),
            'drafts' => $drafts,
            'queue' => $queue->list(3),
            'needs_homepage' => $this->isGranted('ROLE_ADMIN') && null === $site->homepageId(),
        ], new Response(headers: ['Cache-Control' => 'private, no-store']));
    }
}
