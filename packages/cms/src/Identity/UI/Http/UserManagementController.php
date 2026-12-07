<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Http;

use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Identity\Application\UserConflict;
use Cms89\Cms\Identity\Application\UserNotFound;
use Cms89\Cms\Identity\UI\Form\UserType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/users')]
final class UserManagementController extends AbstractController
{
    public function __construct(private readonly ManageUsers $users)
    {
    }

    #[Route('', name: 'admin_users', methods: ['GET'])]
    public function index(): Response
    {
        $response = $this->render('@identity/users/index.html.twig', ['users' => $this->users->list()]);
        $response->headers->set('Cache-Control', 'no-store');

        return $response;
    }

    #[Route('/new', name: 'admin_user_new', methods: ['GET', 'POST'])]
    public function create(Request $request): Response
    {
        $form = $this->createForm(UserType::class, ['username' => '', 'email' => '', 'displayName' => 'Member', 'role' => 'user', 'password' => '']);
        $form->handleRequest($request);
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $user = $this->users->create($data['email'], $data['password'], $data['role'], trim($data['displayName']) ?: 'Member', $data['username']);
                $this->addFlash('success', 'User created.');

                return $this->redirectToRoute('admin_user_edit', ['id' => $user->id], Response::HTTP_SEE_OTHER);
            } catch (UserFacingError $e) {
                $form->addError(new FormError($e->getMessage()));
            }
        }

        return $this->render('@identity/users/edit.html.twig', [
            'form' => $form, 'account' => null, 'editing_self' => false,
        ], new Response(status: $form->isSubmitted() ? Response::HTTP_UNPROCESSABLE_ENTITY : Response::HTTP_OK, headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}/edit', name: 'admin_user_edit', methods: ['GET', 'POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function edit(string $id, Request $request, Security $security): Response
    {
        try {
            $account = $this->users->get($id);
        } catch (UserNotFound) {
            throw $this->createNotFoundException();
        }
        $identifier = $this->getUser()->getUserIdentifier();
        $self = $account->email === $identifier;
        $form = $this->createForm(UserType::class, [
            'username' => $account->username,
            'email' => $account->email,
            'displayName' => $account->displayName,
            'role' => $account->role,
            'active' => $account->active,
            'password' => '',
        ], ['editing' => true, 'self' => $self, 'version' => $account->version]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? Response::HTTP_UNPROCESSABLE_ENTITY : Response::HTTP_OK;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $this->users->update($id, $data['email'], $data['role'], $data['active'], (null === $data['password'] || '' === $data['password']) ? null : $data['password'], $identifier, (int) $form->get('version')->getData(), trim($data['displayName']) ?: 'Member', $data['username']);
                if ($self) {
                    // The account form already validated CSRF. Invalidate this
                    // session explicitly: its managed User was revised in place.
                    $response = $security->logout(false) ?? new Response();
                    $response->setStatusCode(Response::HTTP_SEE_OTHER);
                    $response->headers->set('Location', $this->generateUrl('cms89_login'));
                    $this->addFlash('success', 'Your account was saved. Sign in again with your updated details.');

                    return $response;
                }
                $this->addFlash('success', 'User saved.');

                return $this->redirectToRoute('admin_user_edit', ['id' => $id], Response::HTTP_SEE_OTHER);
            } catch (UserNotFound) {
                throw $this->createNotFoundException();
            } catch (UserConflict $e) {
                $status = Response::HTTP_CONFLICT;
                $form->addError(new FormError($e->getMessage()));
            } catch (UserFacingError $e) {
                $form->addError(new FormError($e->getMessage()));
            }
        }

        return $this->render('@identity/users/edit.html.twig', [
            'form' => $form, 'account' => $account, 'editing_self' => $self,
        ], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }
}
