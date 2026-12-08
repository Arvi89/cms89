<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\UI\Form;

use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\PasswordType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * Saves or removes the key for one provider. The key is never sent back to the browser.
 * cms.js offers Remove only for a provider whose key is saved.
 *
 * @extends AbstractType<array<string, mixed>>
 */
final class ProviderKeyType extends AbstractType
{
    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['saved_keys' => [], 'translation_domain' => 'ai_settings']);
        $resolver->setAllowedTypes('saved_keys', 'bool[]');
    }

    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        /** @var array<string, bool> $saved */
        $saved = $options['saved_keys'];
        $builder
            ->add('provider', ChoiceType::class, [
                'label' => 'Provider', 'choices' => array_flip(AiConfiguration::PROVIDERS),
                'choice_translation_domain' => false, 'constraints' => [new Assert\NotBlank()],
                'choice_attr' => static fn (string $provider): array => ($saved[$provider] ?? false) ? ['data-ai-key-saved' => ''] : [],
                'attr' => ['data-ai-key-provider' => ''],
            ])
            ->add('key', PasswordType::class, [
                'label' => 'API key', 'required' => false, 'always_empty' => true, 'empty_data' => '', 'trim' => false,
                'help' => 'Create one in your provider’s account, then paste it here. Saving a new key replaces the old one.',
                'attr' => ['autocomplete' => 'new-password', 'maxlength' => 4096], 'constraints' => [new Assert\Length(max: 4096)],
            ])
            ->add('remove', SubmitType::class, [
                'label' => 'Remove saved key', 'attr' => ['class' => 'button button-secondary', 'data-ai-key-remove' => ''],
            ])
            ->add('revision', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/\A[a-f0-9]{64}\z/D')]]);
    }
}
