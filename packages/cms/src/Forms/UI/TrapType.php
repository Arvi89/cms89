<?php

declare(strict_types=1);

namespace Cms89\Cms\Forms\UI;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\FormView;
use Symfony\Component\OptionsResolver\OptionsResolver;

/**
 * The honeypot's field: hidden from people, keyboards and screen readers, and always shown empty.
 *
 * @extends AbstractType<string>
 */
final class TrapType extends AbstractType
{
    public function buildView(FormView $view, FormInterface $form, array $options): void
    {
        $view->vars['value'] = '';
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'required' => false,
            'empty_data' => '',
            'row_attr' => ['class' => 'form-trap', 'aria-hidden' => 'true'],
            // Password managers that fill forms by themselves skip fields marked for them.
            'attr' => [
                'tabindex' => '-1', 'autocomplete' => 'off',
                'data-1p-ignore' => 'true', 'data-lpignore' => 'true', 'data-bwignore' => 'true', 'data-form-type' => 'other',
            ],
        ]);
    }

    public function getParent(): string
    {
        return TextType::class;
    }
}
