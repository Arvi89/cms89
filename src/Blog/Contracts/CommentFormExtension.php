<?php

declare(strict_types=1);

namespace App\Blog\Contracts;

use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;

/** Optional public-form checks run after core protection, before a comment is saved.
 * Implementations carry the blog.comment_form_extension service tag.
 * Disabled extensions must not challenge or verify submissions.
 */
interface CommentFormExtension
{
    public function buildForm(FormBuilderInterface $builder): void;

    /** Add friendly form errors on rejection. Called only for a valid form. */
    public function validate(FormInterface $form): void;
}
