<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\PasswordType;
use Symfony\Component\Form\Extension\Core\Type\RepeatedType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class ProfileType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('username', UsernameType::class)
            ->add('displayName', TextType::class, [
                'label' => 'Display name', 'help' => 'Your name for your account. Forms and comments use your username.', 'empty_data' => '',
                'attr' => ['autocomplete' => 'name', 'maxlength' => 80],
                'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 80)],
            ])
            ->add('currentPassword', PasswordType::class, [
                'label' => 'Current password', 'required' => false, 'trim' => false, 'empty_data' => '',
                'help' => 'Required when choosing a new password.', 'attr' => ['autocomplete' => 'current-password'],
            ])
            ->add('plainPassword', RepeatedType::class, [
                'type' => PasswordType::class, 'required' => false, 'invalid_message' => 'The passwords must match.',
                'options' => ['trim' => false, 'empty_data' => '', 'attr' => ['autocomplete' => 'new-password']],
                'first_options' => ['label' => 'New password', 'help' => 'Leave both fields empty to keep the existing password.'],
                'second_options' => ['label' => 'Confirm password'],
            ])
            ->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[1-9][0-9]{0,9}$/D')]]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        // Labels and help texts are in the site's language: the page runs #[InSiteLanguage].
        $resolver->setDefault('translation_domain', 'site_member');
    }
}
