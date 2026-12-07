<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts;

use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;

/** Optional public-form checks run after core protection, before a comment is saved.
 * Implementations carry the comments.form_extension service tag.
 * Disabled extensions must not challenge or verify submissions.
 */
interface CommentFormExtension
{
    /** @param FormBuilderInterface<mixed> $builder */
    public function buildForm(FormBuilderInterface $builder): void;

    /**
     * Add friendly form errors on rejection. Called only for a valid form.
     *
     * @param FormInterface<mixed> $form
     */
    public function validate(FormInterface $form): void;
}
