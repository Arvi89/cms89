<?php

declare(strict_types=1);

namespace App\Blog\UI\Http;

use App\Blog\Application\Comments\CommentQueries;
use App\Identity\Contracts\CurrentIdentity;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_USER')]
final class MemberCommentController extends AbstractController
{
    #[Route('/account/comments', name: 'member_comments', methods: ['GET'], priority: 20)]
    public function index(
        CurrentIdentity $identity,
        CommentQueries $comments,
        #[MapQueryString] MemberCommentQuery $query = new MemberCommentQuery(),
    ): Response {
        $page = $comments->byAuthor($identity->id() ?? throw $this->createAccessDeniedException(), $query->page);
        if ($query->page > 1 && [] === $page->items) {
            throw $this->createNotFoundException();
        }

        return $this->render('@blog/member/comments.html.twig', ['comments' => $page], new Response(headers: ['Cache-Control' => 'private, no-store']));
    }
}
