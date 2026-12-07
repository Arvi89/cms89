<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\UI\Form;

use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\PasswordType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * Saves or removes the key for one provider. The key is never sent back to the browser.
 *
 * @extends AbstractType<array<string, mixed>>
 */
final class ProviderKeyType extends AbstractType
{
    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['translation_domain' => 'ai_settings']);
    }

    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('provider', ChoiceType::class, [
                'label' => 'AI provider', 'choices' => array_flip(AiConfiguration::PROVIDERS),
                'choice_translation_domain' => false, 'constraints' => [new Assert\NotBlank()],
            ])
            ->add('key', PasswordType::class, [
                'label' => 'New API key', 'required' => false, 'always_empty' => true, 'empty_data' => '', 'trim' => false,
                'attr' => ['autocomplete' => 'new-password', 'maxlength' => 4096], 'constraints' => [new Assert\Length(max: 4096)],
            ])
            ->add('remove', CheckboxType::class, ['label' => 'Remove the saved key for this provider', 'required' => false])
            ->add('revision', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/\A[a-f0-9]{64}\z/D')]]);
    }
}
