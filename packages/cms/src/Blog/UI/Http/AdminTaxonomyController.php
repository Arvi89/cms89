<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Cms89\Cms\Blog\Application\ManageTaxonomy;
use Cms89\Cms\Blog\Application\TaxonomyConflict;
use Cms89\Cms\Blog\Contracts\TaxonomyCatalog;
use Cms89\Cms\Blog\UI\Form\TaxonomyInput;
use Cms89\Cms\Blog\UI\Form\TaxonomyType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Constraints as Assert;

#[IsGranted('ROLE_EDITOR')]
#[Route('/admin/taxonomy')]
final class AdminTaxonomyController extends AbstractController
{
    public function __construct(
        private readonly TaxonomyCatalog $terms,
        private readonly ManageTaxonomy $manage,
        private readonly FormFactoryInterface $forms,
    ) {
    }

    #[Route('', name: 'admin_taxonomy_index', methods: ['GET'])]
    public function index(#[MapQueryString] TaxonomyQuery $query = new TaxonomyQuery()): Response
    {
        $terms = array_values(array_filter($this->terms->list(), static fn ($term) => $term->type === $query->type));
        $deleteForms = [];
        foreach ($terms as $term) {
            $deleteForms[$term->id] = $this->deleteForm($term->id, $term->version)->createView();
        }

        return $this->render('@blog/taxonomy/index.html.twig', ['terms' => $terms, 'type' => $query->type, 'delete_forms' => $deleteForms], new Response(headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{type}/new', name: 'admin_taxonomy_new', methods: ['GET', 'POST'], requirements: ['type' => 'category|tag'])]
    public function create(string $type, Request $request): Response
    {
        $form = $this->createForm(TaxonomyType::class, new TaxonomyInput());
        $form->handleRequest($request);
        if ($form->isSubmitted() && $form->isValid()) {
            $input = $form->getData();
            try {
                $this->manage->save(null, $type, $input->name, $input->slug);
                $this->addFlash('success', ucfirst($type).' created.');

                return $this->redirectToRoute('admin_taxonomy_index', ['type' => $type], Response::HTTP_SEE_OTHER);
            } catch (UserFacingError $e) {
                $form->addError(new FormError($e->getMessage()));
            }
        }

        return $this->render('@blog/taxonomy/edit.html.twig', ['form' => $form, 'term' => null, 'type' => $type], new Response(status: $form->isSubmitted() ? 422 : 200, headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}/edit', name: 'admin_taxonomy_edit', methods: ['GET', 'POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function edit(string $id, Request $request): Response
    {
        $term = $this->terms->find($id) ?? throw $this->createNotFoundException();
        $form = $this->createForm(TaxonomyType::class, new TaxonomyInput($term->name, $term->slug), ['version' => $term->version]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $input = $form->getData();
            try {
                $this->manage->save($id, $term->type, $input->name, $input->slug, (int) $form->get('version')->getData());
                $this->addFlash('success', ucfirst($term->type).' saved.');

                return $this->redirectToRoute('admin_taxonomy_index', ['type' => $term->type], Response::HTTP_SEE_OTHER);
            } catch (TaxonomyConflict $e) {
                $status = 409;
                $form->addError(new FormError($e->getMessage()));
            } catch (UserFacingError $e) {
                $form->addError(new FormError($e->getMessage()));
            }
        }

        return $this->render('@blog/taxonomy/edit.html.twig', ['form' => $form, 'term' => $term, 'type' => $term->type], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}/delete', name: 'admin_taxonomy_delete', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function delete(string $id, Request $request): Response
    {
        $term = $this->terms->find($id) ?? throw $this->createNotFoundException();
        $form = $this->deleteForm($id, $term->version);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            throw $this->createAccessDeniedException('Reload the topic list before trying again.');
        }
        try {
            $this->manage->delete($id, (int) $form->get('version')->getData());
            $this->addFlash('success', ucfirst($term->type).' deleted.');
        } catch (TaxonomyConflict $e) {
            return $this->render('@blog/admin/conflict.html.twig', ['message' => $e->getMessage()], new Response(status: 409));
        } catch (UserFacingError $e) {
            $this->addFlash('error', $e->getMessage());
        }

        return $this->redirectToRoute('admin_taxonomy_index', ['type' => $term->type], Response::HTTP_SEE_OTHER);
    }

    private function deleteForm(string $id, int $version): \Symfony\Component\Form\FormInterface
    {
        return $this->forms->createNamedBuilder('delete_'.$id, FormType::class, null, [
            'action' => $this->generateUrl('admin_taxonomy_delete', ['id' => $id]),
            'csrf_token_id' => 'taxonomy_delete_'.$id,
        ])->add('version', HiddenType::class, ['data' => (string) $version, 'constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[1-9][0-9]{0,9}$/D')]])->getForm();
    }
}
