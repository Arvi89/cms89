<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Cms89\Cms\Comments\Application\CommentConflict;
use Cms89\Cms\Comments\Application\CommentMissing;
use Cms89\Cms\Comments\Application\CommentPage;
use Cms89\Cms\Comments\Application\CommentQueries;
use Cms89\Cms\Comments\Application\ModerateComment;
use Cms89\Cms\Comments\UI\Form\ModerationType;
use Cms89\Cms\Comments\UI\Presentation\CommentReviews;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/comments')]
final class AdminCommentController extends AbstractController
{
    #[Route('', name: 'admin_comments', methods: ['GET'])]
    public function index(
        CommentQueries $comments,
        CommentReviews $reviews,
        #[MapQueryString] ModerationQuery $query = new ModerationQuery(),
    ): Response {
        try {
            $page = null === $query->id
                ? $comments->moderation($query->status, $query->page, 20)
                : new CommentPage([$comments->one($query->id)], 1, 1, 20);
        } catch (CommentMissing) {
            throw $this->createNotFoundException();
        }
        if ($query->page > 1 && [] === $page->items) {
            throw $this->createNotFoundException();
        }
        $commentReviews = $reviews->forComments(array_column($page->items, 'id'));
        $forms = [];
        foreach ($page->items as $comment) {
            $needsReview = false;
            foreach ($commentReviews[$comment->id] ?? [] as $review) {
                $needsReview = $needsReview || in_array($review->state, ['flagged', 'failed'], true);
            }
            foreach ($this->actions($comment->status, $needsReview) as $action => $label) {
                $forms[$comment->id][$action] = [
                    'label' => $label,
                    'form' => $this->createForm(ModerationType::class, ['version' => (string) $comment->version, 'status' => $query->status, 'page' => (string) $query->page, 'focused' => null !== $query->id ? '1' : '0'], [
                        'action' => $this->generateUrl('admin_comment_action', ['id' => $comment->id, 'action' => $action]),
                        'method' => 'POST',
                        'csrf_token_id' => 'comment_'.$action.'_'.$comment->id,
                    ])->createView(),
                ];
            }
        }

        return $this->render('@comments/admin/index.html.twig', [
            'comments' => $page, 'single_comment' => null !== $query->id, 'counts' => $comments->counts(), 'selected_status' => $query->status,
            'comment_reviews' => $commentReviews,
            'comment_pages' => max(1, (int) ceil($page->total / $page->perPage)), 'moderation_forms' => $forms,
        ], new Response(headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/{id}/{action}', name: 'admin_comment_action', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}', 'action' => 'approve|unapprove|spam|trash|restore|confirm'])]
    public function action(
        string $id,
        string $action,
        Request $request,
        ModerateComment $moderate,
        CommentQueries $comments,
    ): Response {
        $form = $this->createForm(ModerationType::class, null, [
            'csrf_token_id' => 'comment_'.$action.'_'.$id,
        ]);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            throw $this->createAccessDeniedException('Reload the moderation queue before trying this action.');
        }
        $data = $form->getData();
        try {
            $moderate($id, (int) $data['version'], $action);
            $this->addFlash('success', match ($action) {
                'approve' => 'Comment approved.',
                'confirm' => 'Comment kept published and review closed.',
                'unapprove' => 'Comment moved to Pending.',
                'spam' => 'Comment marked as spam.',
                'trash' => 'Comment moved to Trash.',
                default => 'Comment restored to Pending.',
            });
        } catch (CommentMissing) {
            throw $this->createNotFoundException();
        } catch (CommentConflict $e) {
            return $this->render('@comments/admin/conflict.html.twig', ['message' => $e->getMessage()], new Response(status: Response::HTTP_CONFLICT, headers: ['Cache-Control' => 'no-store']));
        } catch (UserFacingError $e) {
            $this->addFlash('error', $e->getMessage());
        }
        $status = $data['status'] ?: 'review';
        $lastPage = max(1, (int) ceil(($comments->counts()[$status] ?? 0) / 20));
        $page = min(max(1, (int) $data['page']), $lastPage);
        $parameters = [
            ...('review' !== $status ? ['status' => $status] : []),
            ...($page > 1 ? ['page' => $page] : []),
            ...('1' === $data['focused'] ? ['id' => $id] : []),
        ];

        return $this->redirectToRoute('admin_comments', $parameters, Response::HTTP_SEE_OTHER);
    }

    /** @return array<string, string> */
    private function actions(string $status, bool $needsReview): array
    {
        return match ($status) {
            'approved' => [...($needsReview ? ['confirm' => 'Keep published'] : []), 'unapprove' => 'Move to Pending', 'spam' => 'Spam', 'trash' => 'Trash'],
            'spam' => ['restore' => 'Restore to pending', 'trash' => 'Trash'],
            'trash' => ['restore' => 'Restore to pending'],
            default => ['approve' => 'Approve', 'spam' => 'Spam', 'trash' => 'Trash'],
        };
    }
}
