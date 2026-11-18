<?php

declare(strict_types=1);

namespace App\Blog\UI\Http;

use App\Blog\Contracts\CommentFormExtension;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;

final readonly class CommentFormExtensions
{
    /** @param iterable<CommentFormExtension> $extensions */
    public function __construct(
        #[AutowireIterator('blog.comment_form_extension')]
        private iterable $extensions,
    ) {
    }

    public function buildForm(FormBuilderInterface $builder): void
    {
        foreach ($this->extensions as $extension) {
            $extension->buildForm($builder);
        }
    }

    public function validate(FormInterface $form): bool
    {
        foreach ($this->extensions as $extension) {
            $extension->validate($form);
            if (!$form->isValid()) {
                return false;
            }
        }

        return $form->isValid();
    }
}
