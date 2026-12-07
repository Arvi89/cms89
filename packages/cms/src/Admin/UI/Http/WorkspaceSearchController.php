<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\UI\Http;

use Cms89\Cms\Admin\UI\WorkspaceSearch;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryParameter;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class WorkspaceSearchController extends AbstractController
{
    #[Route('/admin/workspace/search', name: 'admin_workspace_search', methods: ['GET'], format: 'json')]
    public function __invoke(
        WorkspaceSearch $search,
        #[MapQueryParameter(options: ['regexp' => '/\A.{0,200}\z/us'], validationFailedStatusCode: Response::HTTP_BAD_REQUEST)]
        string $q = '',
    ): JsonResponse {
        return $this->json($search->results($q, $this->isGranted('ROLE_ADMIN')), headers: ['Cache-Control' => 'private, no-store']);
    }
}
