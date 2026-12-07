<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Cms89\Cms\Comments\Contracts\CommentFormExtension;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;

final readonly class CommentFormExtensions
{
    /** @param iterable<CommentFormExtension> $extensions */
    public function __construct(
        #[AutowireIterator('comments.form_extension')]
        private iterable $extensions,
    ) {
    }

    /** @param FormBuilderInterface<mixed> $builder */
    public function buildForm(FormBuilderInterface $builder): void
    {
        foreach ($this->extensions as $extension) {
            $extension->buildForm($builder);
        }
    }

    /** @param FormInterface<mixed> $form */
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
