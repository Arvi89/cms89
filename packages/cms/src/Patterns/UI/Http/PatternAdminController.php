<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\UI\Http;

use Cms89\Cms\Patterns\Contracts\PatternConflict;
use Cms89\Cms\Patterns\Contracts\PatternLibrary;
use Cms89\Cms\Patterns\Contracts\PatternMissing;
use Cms89\Cms\Patterns\UI\Form\PatternMetadataType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
#[Route('/admin/patterns')]
final class PatternAdminController extends AbstractController
{
    #[Route('', name: 'admin_patterns', methods: ['GET'])]
    public function index(
        PatternLibrary $patterns,
        #[MapQueryString] PatternQuery $query = new PatternQuery(),
    ): Response {
        return $this->render('@patterns/index.html.twig', ['patterns' => $patterns->search($query->search, $query->offset, $query->limit), 'query' => $query], new Response(headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}', name: 'admin_pattern_edit', methods: ['GET', 'POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function edit(string $id, Request $request, PatternLibrary $patterns): Response
    {
        try {
            $pattern = $patterns->get($id);
        } catch (PatternMissing) {
            throw $this->createNotFoundException();
        }
        $form = $this->createForm(PatternMetadataType::class, ['name' => $pattern->name, 'version' => $pattern->version]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $patterns->rename($id, (int) $data['version'], $data['name']);
                $this->addFlash('success', 'Pattern renamed.');

                return $this->redirectToRoute('admin_pattern_edit', ['id' => $id], 303);
            } catch (PatternConflict $e) {
                $status = 409;
                $form->addError(new FormError($e->getMessage()));
            } catch (UserFacingError $e) {
                $form->addError(new FormError($e->getMessage()));
            }
        }

        return $this->render('@patterns/edit.html.twig', ['pattern' => $pattern, 'form' => $form], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}/delete', name: 'admin_pattern_delete', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function delete(string $id, Request $request, PatternLibrary $patterns): Response
    {
        if (!$this->isCsrfTokenValid('delete_pattern_'.$id, $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException('Invalid CSRF token.');
        }
        $version = $request->request->get('version');
        if (!is_string($version) || !preg_match('/^[1-9][0-9]{0,9}$/D', $version)) {
            throw $this->createAccessDeniedException('Reload the pattern before deleting it.');
        }
        try {
            $patterns->remove($id, (int) $version);
        } catch (PatternMissing) {
            throw $this->createNotFoundException();
        } catch (PatternConflict $e) {
            return $this->render('@patterns/conflict.html.twig', ['message' => $e->getMessage()], new Response(status: 409));
        }
        $this->addFlash('success', 'Pattern removed. Existing page copies are kept.');

        return $this->redirectToRoute('admin_patterns', status: 303);
    }
}
