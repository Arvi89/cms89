<?php

declare(strict_types=1);

namespace App\Blog\UI\Http;

use App\Blog\Application\Comments\CommentSubmissionProtection;
use App\Blog\Application\Comments\CommentSubmissionRejected;
use App\Blog\Application\Comments\SubmitComment;
use App\Blog\Application\PostQueries;
use App\Blog\Contracts\PostMissing;
use App\Blog\Contracts\TaxonomyCatalog;
use App\Identity\Contracts\CurrentIdentity;
use App\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_USER')]
final class PublicCommentController extends AbstractController
{
    #[Route('/blog/{slug}/comments', name: 'blog_comment_submit', methods: ['POST'], requirements: ['slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'])]
    public function submit(
        string $slug,
        Request $request,
        PostQueries $posts,
        TaxonomyCatalog $terms,
        CommentSection $section,
        SubmitComment $submit,
        CurrentIdentity $identity,
        CommentSubmissionProtection $protection,
        CommentFormExtensions $extensions,
    ): Response {
        try {
            $post = $posts->publishedBySlug($slug);
        } catch (PostMissing) {
            throw $this->createNotFoundException();
        }
        $authorId = $identity->id() ?? throw $this->createAccessDeniedException();
        $form = $section->form($post);
        $form->handleRequest($request);
        $status = Response::HTTP_UNPROCESSABLE_ENTITY;
        $headers = ['Cache-Control' => 'no-store'];
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $comment = $protection->submit(
                    $authorId, $post->id, $data->body, $request->getClientIp(),
                    function () use ($extensions, $form, $submit, $post, $authorId, $identity, $data) {
                        if (!$extensions->validate($form)) {
                            return null;
                        }

                        return $submit($post->id, $authorId, $identity->username() ?? throw $this->createAccessDeniedException(), $data->body);
                    },
                );
                if (null !== $comment) {
                    $this->addFlash('comment_success', 'approved' === $comment->status ? 'Your comment was submitted.' : 'Your comment was submitted and is waiting for administrator approval.');

                    return $this->redirectToRoute('blog_post', ['slug' => $post->slug, '_fragment' => 'comments'], Response::HTTP_SEE_OTHER);
                }
            } catch (CommentSubmissionRejected $error) {
                $form->addError(new FormError($error->getMessage()));
                $status = Response::HTTP_TOO_MANY_REQUESTS;
                $headers['Retry-After'] = (string) $error->retrySeconds;
            } catch (PostMissing) {
                throw $this->createNotFoundException();
            } catch (UserFacingError $error) {
                $form->addError(new FormError($error->getMessage()));
            }
        }

        return $this->render('@blog/public/post.html.twig', [
            'post' => $post,
            'post_terms' => array_values(array_filter($terms->list(), static fn ($term) => in_array($term->id, $post->taxonomyIds, true))),
            ...$section->values($post, form: $form),
        ], new Response(status: $status, headers: $headers));
    }
}
