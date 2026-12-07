<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\UI\Http;

use Cms89\Cms\Patterns\Contracts\PatternConflict;
use Cms89\Cms\Patterns\Contracts\PatternLibrary;
use Cms89\Cms\Patterns\Contracts\PatternMissing;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsCsrfTokenValid;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
#[Route('/admin/editor/patterns')]
#[IsCsrfTokenValid(
    'page_editor',
    tokenKey: 'X-CSRF-Token',
    methods: ['POST', 'PUT', 'PATCH', 'DELETE'],
    tokenSource: IsCsrfTokenValid::SOURCE_HEADER,
)]
final class PatternApiController extends AbstractController
{
    #[Route('', name: 'admin_patterns_api', methods: ['GET'], format: 'json')]
    public function index(
        PatternLibrary $patterns,
        #[MapQueryString] PatternQuery $query = new PatternQuery(),
    ): JsonResponse {
        return $this->json($patterns->search($query->search, $query->offset, $query->limit), headers: ['Cache-Control' => 'no-store']);
    }

    #[Route('/{id}', name: 'admin_pattern_api_get', methods: ['GET'], format: 'json', requirements: ['id' => '[a-f0-9]{32}'])]
    public function get(string $id, PatternLibrary $patterns): JsonResponse
    {
        return $this->result(fn () => $patterns->get($id));
    }

    #[Route('', name: 'admin_pattern_api_create', methods: ['POST'], format: 'json')]
    public function create(#[MapRequestPayload] PatternPayload $payload, PatternLibrary $patterns): JsonResponse
    {
        return $this->result(fn () => $patterns->save(null, $payload->version, $payload->name, $payload->document), 201);
    }

    #[Route('/{id}', name: 'admin_pattern_api_update', methods: ['PUT'], format: 'json', requirements: ['id' => '[a-f0-9]{32}'])]
    public function update(
        string $id,
        #[MapRequestPayload] PatternPayload $payload,
        PatternLibrary $patterns,
    ): JsonResponse {
        return $this->result(fn () => $patterns->save($id, $payload->version, $payload->name, $payload->document));
    }

    private function result(callable $action, int $status = 200): JsonResponse
    {
        try {
            return $this->json($action(), $status, headers: ['Cache-Control' => 'no-store']);
        } catch (PatternMissing $e) {
            return $this->json(['message' => $e->getMessage()], 404);
        } catch (PatternConflict $e) {
            return $this->json(['message' => $e->getMessage()], 409);
        } catch (UserFacingError $e) {
            return $this->json(['message' => $e->getMessage()], 422);
        }
    }
}
