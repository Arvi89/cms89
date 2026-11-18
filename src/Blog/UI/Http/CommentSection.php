<?php

declare(strict_types=1);

namespace App\Blog\UI\Http;

use App\Blog\Application\Comments\CommentQueries;
use App\Blog\Application\Comments\ManageCommentSettings;
use App\Blog\Application\PublishedPost;
use App\Blog\UI\Form\CommentInput;
use App\Blog\UI\Form\CommentType;
use App\Identity\Contracts\CurrentIdentity;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Core\Authorization\AuthorizationCheckerInterface;

final readonly class CommentSection
{
    public function __construct(
        private CommentQueries $comments,
        private FormFactoryInterface $forms,
        private UrlGeneratorInterface $urls,
        private AuthorizationCheckerInterface $authorization,
        private CurrentIdentity $identity,
        private ManageCommentSettings $settings,
    ) {
    }

    public function form(PublishedPost $post): FormInterface
    {
        return $this->forms->create(CommentType::class, new CommentInput($this->identity->username() ?? ''), [
            'action' => $this->urls->generate('blog_comment_submit', ['slug' => $post->slug]).'#comments',
            'method' => 'POST', 'identity_locked' => null !== $this->identity->id(),
            'require_approval' => $this->settings->get()->requireApproval,
        ]);
    }

    public function values(PublishedPost $post, int $page = 1, ?FormInterface $form = null): array
    {
        $comments = $this->comments->approved($post->id, $page, 20);
        $authorId = $this->identity->id();
        if ($page > 1 && [] === $comments->items) {
            throw new NotFoundHttpException();
        }

        return [
            'comments' => $comments,
            'own_pending_comments' => null !== $authorId
                ? $this->comments->pendingForAuthor($post->id, $authorId)
                : null,
            'comment_pages' => max(1, (int) ceil($comments->total / $comments->perPage)),
            'comment_form' => ($form ?? ($this->authorization->isGranted('ROLE_USER') ? $this->form($post) : null))?->createView(),
        ];
    }
}
