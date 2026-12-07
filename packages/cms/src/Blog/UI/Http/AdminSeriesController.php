<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Cms89\Cms\Blog\Application\ManageSeries;
use Cms89\Cms\Blog\UI\Form\SeriesInput;
use Cms89\Cms\Blog\UI\Form\SeriesType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class AdminSeriesController extends AbstractController
{
    #[Route('/admin/posts/series', name: 'admin_series', methods: ['GET'])]
    public function index(ManageSeries $series): Response
    {
        $items = [];
        foreach ($series->all() as $item) {
            $items[] = [...$item, 'count' => count($series->members($item['id']))];
        }

        return $this->render('@blog/admin/series/index.html.twig', ['items' => $items], new Response(headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/admin/posts/series/new', name: 'admin_series_new', methods: ['GET', 'POST'])]
    #[Route('/admin/posts/series/{id}/edit', name: 'admin_series_edit', methods: ['GET', 'POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function edit(Request $request, ManageSeries $series, ?string $id = null): Response
    {
        $item = null === $id ? null : $series->find($id);
        if (null !== $id && null === $item) {
            throw $this->createNotFoundException();
        }
        $members = null === $id ? [] : $series->members($id);
        $data = new SeriesInput($item['title'] ?? '', $item['slug'] ?? '', $item['description'] ?? '', implode(',', array_map(static fn ($p) => $p->getId(), $members)), (string) ($item['version'] ?? 0));
        $form = $this->createForm(SeriesType::class, $data);
        $form->handleRequest($request);
        $status = 200;
        if ($form->isSubmitted()) {
            $status = 422;
            if ($form->isValid()) {
                try {
                    $saved = $series->save($id, (int) $data->version, $data->title, $data->slug, $data->description, !$data->order ? [] : explode(',', $data->order));
                    $this->addFlash('success', 'Series saved. Published posts follow this order.');

                    return $this->redirectToRoute('admin_series_edit', ['id' => $saved['id']], 303);
                } catch (UserFacingError $e) {
                    $form->addError(new \Symfony\Component\Form\FormError($e->getMessage()));
                }
            }
        }

        return $this->render('@blog/admin/series/edit.html.twig', ['form' => $form, 'item' => $item, 'members' => $members], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/admin/editor/series-options', name: 'admin_series_options', methods: ['GET', 'POST'], format: 'json')]
    public function options(
        Request $request,
        ManageSeries $series,
        #[MapRequestPayload] ?SeriesCreatePayload $payload = null,
    ): JsonResponse {
        if ($request->isMethod('GET')) {
            return $this->json(['items' => $series->all()], headers: ['Cache-Control' => 'no-store']);
        }
        if (!$this->isCsrfTokenValid('page_editor', $request->headers->get('X-CSRF-Token'))) {
            throw $this->createAccessDeniedException('Reload the editor before creating a series.');
        }
        if (null === $payload) {
            return $this->json(['message' => 'Give the series a title.'], 400);
        }
        try {
            return $this->json($series->save(null, 0, $payload->title, '', ''), 201, headers: ['Cache-Control' => 'no-store']);
        } catch (UserFacingError $e) {
            return $this->json(['message' => $e->getMessage()], 422);
        }
    }

    #[Route('/admin/posts/series/{id}/delete', name: 'admin_series_delete', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function delete(string $id, Request $request, ManageSeries $series): Response
    {
        if (!$this->isCsrfTokenValid('delete_series_'.$id, $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException();
        }
        $version = $request->request->getString('version');
        if (!preg_match('/^[1-9][0-9]*$/D', $version)) {
            throw $this->createAccessDeniedException();
        }
        try {
            $series->remove($id, (int) $version);
            $this->addFlash('success', 'Series removed.');
        } catch (UserFacingError $e) {
            $this->addFlash('error', $e->getMessage());
        }

        return $this->redirectToRoute('admin_series', status: 303);
    }
}
