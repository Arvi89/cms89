<?php

declare(strict_types=1);

namespace App\Blog\UI\Http;

use App\Blog\Application\DeletePost;
use App\Blog\Application\PostQueries;
use App\Blog\Contracts\EditConflict;
use App\Blog\Contracts\PostEditor;
use App\Blog\Contracts\PostMissing;
use App\Content\Contracts\PageEditor;
use App\Content\Contracts\PageMissing;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
#[Route('/admin/posts')]
final class AdminPostController extends AbstractController
{
    #[Route('', name: 'admin_posts', methods: ['GET'])]
    public function index(PostQueries $posts, PageEditor $pages): Response
    {
        try {
            $blogPage = $pages->getByRouteKey('blog.index');
        } catch (PageMissing) {
            $blogPage = null;
        }

        return $this->render('@blog/admin/index.html.twig', ['posts' => $posts->all(), 'blog_page' => $blogPage], new Response(headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}/delete', name: 'admin_post_delete_confirmation', methods: ['GET'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function confirmDelete(string $id, PostEditor $posts): Response
    {
        try {
            $post = $posts->get($id);
        } catch (PostMissing) {
            throw $this->createNotFoundException();
        }

        return $this->render('@blog/admin/delete.html.twig', ['post' => $post], new Response(headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}/{action}', name: 'admin_post_action', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}', 'action' => 'publish|unpublish|delete'])]
    public function action(string $id, string $action, Request $request, PostEditor $posts, DeletePost $delete): Response
    {
        if (!$this->isCsrfTokenValid('post_'.$action.'_'.$id, $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException('Invalid CSRF token.');
        }
        $version = $request->request->get('version');
        if (!is_string($version) || !preg_match('/^[1-9][0-9]{0,9}$/D', $version)) {
            throw $this->createAccessDeniedException('Reload the post before trying this action.');
        }
        try {
            match ($action) {
                'publish' => $posts->publish($id, (int) $version),
                'unpublish' => $posts->unpublish($id, (int) $version),
                'delete' => $delete($id, (int) $version),
                default => throw $this->createNotFoundException(),
            };
        } catch (EditConflict $e) {
            return $this->render('@blog/admin/conflict.html.twig', ['message' => $e->getMessage()], new Response(status: Response::HTTP_CONFLICT, headers: ['Cache-Control' => 'no-store']));
        } catch (PostMissing) {
            throw $this->createNotFoundException();
        } catch (\DomainException $e) {
            $this->addFlash('error', $e->getMessage());

            return $this->redirectToRoute('admin_posts', status: Response::HTTP_SEE_OTHER);
        }
        $this->addFlash('success', match ($action) {
            'publish' => 'Post published.',
            'unpublish' => 'Post returned to draft.',
            default => 'Post deleted.',
        });

        return $this->redirectToRoute('admin_posts', status: Response::HTTP_SEE_OTHER);
    }
}
