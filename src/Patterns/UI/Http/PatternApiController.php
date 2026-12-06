<?php

declare(strict_types=1);

namespace App\Patterns\UI\Http;

use App\Patterns\Contracts\PatternConflict;
use App\Patterns\Contracts\PatternLibrary;
use App\Patterns\Contracts\PatternMissing;
use App\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
#[Route('/admin/editor/patterns')]
final class PatternApiController extends AbstractController
{
    #[Route('', name: 'admin_patterns_api', methods: ['GET'], format: 'json')]
    public function index(PatternLibrary $patterns, #[MapQueryString] PatternQuery $query = new PatternQuery()): JsonResponse
    {
        return $this->json($patterns->search($query->search, $query->offset, $query->limit), headers: ['Cache-Control' => 'no-store']);
    }

    #[Route('/{id}', name: 'admin_pattern_api_get', methods: ['GET'], format: 'json', requirements: ['id' => '[a-f0-9]{32}'])]
    public function get(string $id, PatternLibrary $patterns): JsonResponse
    {
        return $this->result(fn () => $patterns->get($id));
    }

    #[Route('', name: 'admin_pattern_api_create', methods: ['POST'], format: 'json')]
    public function create(Request $request, #[MapRequestPayload] PatternPayload $payload, PatternLibrary $patterns): JsonResponse
    {
        $this->csrf($request);

        return $this->result(fn () => $patterns->save(null, $payload->version, $payload->name, $payload->document), 201);
    }

    #[Route('/{id}', name: 'admin_pattern_api_update', methods: ['PUT'], format: 'json', requirements: ['id' => '[a-f0-9]{32}'])]
    public function update(string $id, Request $request, #[MapRequestPayload] PatternPayload $payload, PatternLibrary $patterns): JsonResponse
    {
        $this->csrf($request);

        return $this->result(fn () => $patterns->save($id, $payload->version, $payload->name, $payload->document));
    }

    private function csrf(Request $request): void
    {
        if (!$this->isCsrfTokenValid('page_editor', $request->headers->get('X-CSRF-Token'))) {
            throw $this->createAccessDeniedException('Invalid CSRF token.');
        }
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
