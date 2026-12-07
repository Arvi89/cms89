<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Cms89\Cms\Blog\Contracts\PostDiscussion;
use Cms89\Cms\Blog\Contracts\PostReference;
use Cms89\Cms\Comments\Application\CommentQueries;
use Cms89\Cms\Comments\Application\ManageCommentSettings;
use Cms89\Cms\Comments\UI\Form\CommentInput;
use Cms89\Cms\Comments\UI\Form\CommentType;
use Cms89\Cms\Identity\Contracts\CurrentIdentity;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Core\Authorization\AuthorizationCheckerInterface;
use Twig\Environment;

/** The comments shown below every published post. */
#[AsAlias(PostDiscussion::class)]
final readonly class CommentSection implements PostDiscussion
{
    /** Request attribute holding the comment form a visitor just sent, so the page shows its errors. */
    public const SUBMITTED_FORM = '_comment_form';

    public function __construct(
        private CommentQueries $comments,
        private FormFactoryInterface $forms,
        private UrlGeneratorInterface $urls,
        private AuthorizationCheckerInterface $authorization,
        private CurrentIdentity $identity,
        private ManageCommentSettings $settings,
        private Environment $twig,
    ) {
    }

    /** @return FormInterface<CommentInput> */
    public function form(PostReference $post): FormInterface
    {
        return $this->forms->create(CommentType::class, new CommentInput($this->identity->username() ?? ''), [
            'action' => $this->urls->generate('blog_comment_submit', ['slug' => $post->slug]).'#comments',
            'method' => 'POST', 'identity_locked' => null !== $this->identity->id(),
            'require_approval' => $this->settings->get()->requireApproval,
        ]);
    }

    public function render(PostReference $post, Request $request): string
    {
        $page = filter_var($request->query->get('commentPage', '1'), FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 100000]]);
        $comments = false === $page ? null : $this->comments->approved($post->id, $page, 20);
        if (null === $comments || ($page > 1 && [] === $comments->items)) {
            throw new NotFoundHttpException();
        }
        $authorId = $this->identity->id();
        $form = $request->attributes->get(self::SUBMITTED_FORM);
        if (!$form instanceof FormInterface) {
            $form = $this->authorization->isGranted('ROLE_USER') ? $this->form($post) : null;
        }

        return $this->twig->render('@comments/public/_section.html.twig', [
            'post' => $post,
            'comments' => $comments,
            'own_pending_comments' => null !== $authorId ? $this->comments->pendingForAuthor($post->id, $authorId) : null,
            'comment_pages' => max(1, (int) ceil($comments->total / $comments->perPage)),
            'comment_form' => $form?->createView(),
        ]);
    }
}
