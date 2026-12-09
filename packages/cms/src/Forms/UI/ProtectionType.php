<?php

declare(strict_types=1);

namespace Cms89\Cms\Forms\UI;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\OptionsResolver\OptionsResolver;

/**
 * The group holding a public form's protection fields.
 *
 * @extends AbstractType<array<string, mixed>>
 */
final class ProtectionType extends AbstractType
{
    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'mapped' => false,
            'label' => false,
            'required' => false,
            // A field left from a protection switched off since the page was shown is ignored, not an error.
            'allow_extra_fields' => true,
            // The group has no place of its own to show errors: pass those of hidden fields, such as a CAPTCHA
            // token's, to the form, whose errors every template shows.
            'error_bubbling' => true,
            // After the form's own fields, wherever a template renders the rest of the form.
            'priority' => -1000,
            // Protections translate their labels into the site's language themselves.
            'translation_domain' => false,
        ]);
    }

    public function getBlockPrefix(): string
    {
        return 'cms89_public_form_protection';
    }
}
