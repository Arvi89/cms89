<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Cms89\Cms\Blog\Contracts\BlogRoutes;
use Cms89\Cms\Blog\Contracts\PostMissing;
use Cms89\Cms\Blog\Contracts\PostPages;
use Cms89\Cms\Blog\Contracts\PostReferences;
use Cms89\Cms\Comments\Application\CommentSubmissionProtection;
use Cms89\Cms\Comments\Application\CommentSubmissionRejected;
use Cms89\Cms\Comments\Application\SubmitComment;
use Cms89\Cms\Forms\Contracts\ClientNetwork;
use Cms89\Cms\Identity\Contracts\CurrentIdentity;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Contracts\Translation\TranslatorInterface;

#[IsGranted('ROLE_USER')]
#[InSiteLanguage]
final class PublicCommentController extends AbstractController
{
    public function __construct(private readonly TranslatorInterface $translator)
    {
    }

    #[Route('/{blog}/{slug}/comments', name: 'blog_comment_submit', methods: ['POST'], requirements: [BlogRoutes::PARAMETER => BlogRoutes::ADDRESS, 'slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'], condition: BlogRoutes::CONDITION, priority: BlogRoutes::PRIORITY)]
    public function submit(
        string $slug,
        Request $request,
        PostReferences $posts,
        PostPages $pages,
        CommentSection $section,
        SubmitComment $submit,
        CurrentIdentity $identity,
        CommentSubmissionProtection $protection,
    ): Response {
        $post = $posts->published($slug) ?? throw $this->createNotFoundException();
        $authorId = $identity->id() ?? throw $this->createAccessDeniedException();
        $form = $section->form($post);
        $form->handleRequest($request);
        $status = Response::HTTP_UNPROCESSABLE_ENTITY;
        $headers = ['Cache-Control' => 'no-store'];
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $comment = $protection->submit(
                    $authorId, $post->id, $data->body, ClientNetwork::of($request),
                    fn () => $submit($post->id, $authorId, $identity->username() ?? throw $this->createAccessDeniedException(), $data->body),
                );
                $this->addFlash('comment_success', $this->translator->trans('approved' === $comment->status ? 'Your comment was submitted.' : 'Your comment was submitted and is waiting for administrator approval.', domain: 'site_comments'));

                return $this->redirectToRoute('blog_post', ['slug' => $slug, '_fragment' => 'comments'], Response::HTTP_SEE_OTHER);
            } catch (CommentSubmissionRejected $error) {
                $wait = array_map(fn (array $part): string => $this->translator->trans($part[0], ['%count%' => $part[1]], 'site_comments'), $error->wait());
                $form->addError(new FormError($this->translator->trans($error->sentence(), ['%wait%' => implode(' ', $wait)], 'site_comments')));
                $status = Response::HTTP_TOO_MANY_REQUESTS;
                $headers['Retry-After'] = (string) $error->retrySeconds;
            } catch (PostMissing) {
                throw $this->createNotFoundException();
            } catch (UserFacingError $error) {
                $form->addError(new FormError($this->translator->trans($error->getMessage(), domain: 'site_comments')));
            }
        }
        // Show the post again, with the sent form and its errors in the comment section.
        $request->attributes->set(CommentSection::SUBMITTED_FORM, $form);
        try {
            return $pages->render($slug, $request, new Response(status: $status, headers: $headers));
        } catch (PostMissing) {
            throw $this->createNotFoundException();
        }
    }
}
