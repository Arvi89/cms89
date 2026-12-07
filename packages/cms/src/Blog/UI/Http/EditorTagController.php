<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Cms89\Cms\Blog\Application\InlineTags;
use Cms89\Cms\Blog\Application\TaxonomyConflict;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
#[Route('/admin/editor/tags')]
final class EditorTagController extends AbstractController
{
    #[Route('', name: 'admin_editor_tags', methods: ['GET'], format: 'json')]
    public function search(InlineTags $tags, #[MapQueryString] TagQuery $query = new TagQuery()): JsonResponse
    {
        return $this->json(['items' => $tags->search($query->search, $query->limit)], headers: ['Cache-Control' => 'private, no-store']);
    }

    #[Route('', name: 'admin_editor_tag_create', methods: ['POST'], format: 'json')]
    public function create(Request $request, #[MapRequestPayload] TagPayload $payload, InlineTags $tags): JsonResponse
    {
        if (!$this->isCsrfTokenValid('page_editor', $request->headers->get('X-CSRF-Token'))) {
            throw $this->createAccessDeniedException('Invalid CSRF token.');
        }
        try {
            return $this->json($tags->create($payload->name), headers: ['Cache-Control' => 'private, no-store']);
        } catch (TaxonomyConflict $error) {
            return $this->json(['message' => 'Tags are being updated. Try again shortly.'], 409, ['Cache-Control' => 'private, no-store']);
        } catch (UserFacingError $error) {
            return $this->json(['message' => $error->getMessage()], 422, ['Cache-Control' => 'private, no-store']);
        }
    }
}
