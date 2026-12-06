<?php

declare(strict_types=1);

namespace App\Editor\UI\Http;

use App\Media\Contracts\GalleryConflict;
use App\Media\Contracts\GalleryLibrary;
use App\Media\Contracts\GalleryMissing;
use App\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
#[Route('/admin/editor/galleries', format: 'json')]
final class GalleryController extends AbstractController
{
    public function __construct(private readonly GalleryLibrary $galleries, private readonly GalleryPresenter $presenter)
    {
    }

    #[Route('', name: 'admin_media_galleries', methods: ['GET'])]
    public function list(#[MapQueryString(validationFailedStatusCode: 422, mapWhenEmpty: true)] GalleryQuery $query): JsonResponse
    {
        return $this->result(function () use ($query): array {
            $page = $this->galleries->list($query->search, $query->offset, $query->limit, $query->status);

            return [
                'items' => array_map($this->presenter->item(...), $page->items),
                'total' => $page->total, 'offset' => $page->offset, 'limit' => $page->limit,
            ];
        });
    }

    #[Route('', name: 'admin_media_gallery_create', methods: ['POST'])]
    public function create(Request $request, #[MapRequestPayload] GalleryPayload $payload): JsonResponse
    {
        $this->csrf($request);

        return $this->result(fn (): array => ['gallery' => $this->presenter->item($this->galleries->create(
            $payload->name, $this->images($payload->images, $request), $payload->layout, $payload->columns, $payload->lightbox,
        ))], 201);
    }

    #[Route('/{id}', name: 'admin_media_gallery', methods: ['GET'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function item(string $id): JsonResponse
    {
        return $this->result(function () use ($id): array {
            $gallery = $this->galleries->find($id) ?? throw new GalleryMissing();

            return ['gallery' => $this->presenter->item($gallery)];
        });
    }

    #[Route('/{id}', name: 'admin_media_gallery_update', methods: ['PUT'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function update(string $id, Request $request, #[MapRequestPayload] GalleryPayload $payload): JsonResponse
    {
        $this->csrf($request);

        return $this->result(fn (): array => ['gallery' => $this->presenter->item($this->galleries->update(
            $id, $payload->version, $payload->name, $this->images($payload->images, $request), $payload->layout, $payload->columns, $payload->lightbox,
        ))]);
    }

    #[Route('/{id}/archive', name: 'admin_media_gallery_archive', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function archive(string $id, Request $request, #[MapRequestPayload] GalleryVersionPayload $payload): JsonResponse
    {
        $this->csrf($request);

        return $this->result(fn (): array => ['gallery' => $this->presenter->item($this->galleries->archive($id, $payload->version))]);
    }

    #[Route('/{id}/restore', name: 'admin_media_gallery_restore', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function restore(string $id, Request $request, #[MapRequestPayload] GalleryVersionPayload $payload): JsonResponse
    {
        $this->csrf($request);

        return $this->result(fn (): array => ['gallery' => $this->presenter->item($this->galleries->restore($id, $payload->version))]);
    }

    private function images(array $images, Request $request): array
    {
        $basePath = $request->getBasePath();
        if ('' === $basePath) {
            return $images;
        }

        return array_map(static function (mixed $image) use ($basePath): mixed {
            if (is_array($image) && is_string($image['src'] ?? null) && str_starts_with($image['src'], $basePath.'/media/images/')) {
                $image['src'] = substr($image['src'], strlen($basePath));
            }

            return $image;
        }, $images);
    }

    private function csrf(Request $request): void
    {
        if (!$this->isCsrfTokenValid('page_editor', $request->headers->get('X-CSRF-Token'))) {
            throw $this->createAccessDeniedException('Invalid CSRF token. Reload the media library and try again.');
        }
    }

    private function result(callable $action, int $status = 200): JsonResponse
    {
        try {
            return $this->json($action(), $status, ['Cache-Control' => 'private, no-store']);
        } catch (GalleryConflict $error) {
            return $this->json(['message' => $error->getMessage()], 409, ['Cache-Control' => 'private, no-store']);
        } catch (GalleryMissing $error) {
            return $this->json(['message' => $error->getMessage()], 404, ['Cache-Control' => 'private, no-store']);
        } catch (UserFacingError $error) {
            return $this->json(['message' => $error->getMessage()], 422, ['Cache-Control' => 'private, no-store']);
        }
    }
}
