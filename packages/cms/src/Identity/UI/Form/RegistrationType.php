<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\EmailType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\PasswordType;
use Symfony\Component\Form\Extension\Core\Type\RepeatedType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class RegistrationType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('username', UsernameType::class)
            ->add('displayName', TextType::class, [
                'label' => 'Display name', 'empty_data' => '',
                'help' => 'Your name for your account. Forms and comments use your username; your email stays private.',
                'attr' => ['autocomplete' => 'name', 'maxlength' => 80],
                'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 80)],
            ])
            ->add('email', EmailType::class, [
                'label' => 'Email address', 'empty_data' => '',
                'attr' => ['autocomplete' => 'username', 'maxlength' => 180],
                'constraints' => [new Assert\NotBlank(), new Assert\Email(), new Assert\Length(max: 180)],
            ])
            ->add('plainPassword', RepeatedType::class, [
                'type' => PasswordType::class, 'invalid_message' => 'The passwords must match.',
                'options' => ['trim' => false, 'empty_data' => '', 'attr' => ['autocomplete' => 'new-password']],
                'first_options' => ['label' => 'Password', 'help' => 'Use at least 12 characters and at most 72 bytes.'],
                'second_options' => ['label' => 'Confirm password'],
                'constraints' => [new Assert\NotBlank()],
            ])
            ->add('returnPath', HiddenType::class, ['required' => false, 'empty_data' => '']);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        // Labels and help texts are in the site's language: the page runs #[InSiteLanguage].
        $resolver->setDefaults(['public_form' => 'register', 'translation_domain' => 'site_member']);
    }
}
