<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\EmailType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\PasswordType;
use Symfony\Component\Form\Extension\Core\Type\RepeatedType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class UserType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('username', UsernameType::class)
            ->add('email', EmailType::class, [
                'label' => 'Email address',
                'attr' => ['autocomplete' => 'email', 'maxlength' => 180],
                'constraints' => [new Assert\NotBlank(), new Assert\Email(), new Assert\Length(max: 180)],
            ])
            ->add('displayName', TextType::class, [
                'label' => 'Display name', 'help' => 'Your name for your account. Forms and comments use your username.', 'required' => false, 'empty_data' => 'Member',
                'attr' => ['maxlength' => 80], 'constraints' => [new Assert\Length(max: 80)],
            ])
            ->add('role', ChoiceType::class, [
                'choices' => ['User' => 'user', 'Editor' => 'editor', 'Administrator' => 'admin'],
                'help' => 'Users can sign in to the public site. Editors manage pages, posts, and media. Administrators also manage navigation and users.',
                'disabled' => $options['self'],
                'constraints' => [new Assert\NotBlank(), new Assert\Choice(choices: ['admin', 'editor', 'user'])],
            ])
            ->add('password', RepeatedType::class, [
                'type' => PasswordType::class,
                'required' => !$options['editing'],
                'invalid_message' => 'The passwords must match.',
                'options' => ['trim' => false, 'attr' => ['autocomplete' => 'new-password']],
                'first_options' => [
                    'label' => $options['editing'] ? 'New password' : 'Password',
                    'help' => $options['editing'] ? 'Leave both fields empty to keep the current password. A new password needs at least 12 characters and at most 72 bytes.' : 'Use at least 12 characters and at most 72 bytes.',
                ],
                'second_options' => ['label' => 'Confirm password'],
                'constraints' => $options['editing'] ? [] : [new Assert\NotBlank()],
            ]);
        if ($options['editing']) {
            $builder
                ->add('active', CheckboxType::class, [
                    'label' => 'Account is active',
                    'help' => 'Inactive users cannot sign in. Their pages and media stay available.',
                    'required' => false,
                    'disabled' => $options['self'],
                ])
                ->add('version', HiddenType::class, [
                    'mapped' => false,
                    'data' => (string) $options['version'],
                    'constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[1-9][0-9]{0,9}$/D')],
                ]);
        }
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['editing' => false, 'self' => false, 'version' => null]);
        $resolver->setAllowedTypes('editing', 'bool');
        $resolver->setAllowedTypes('self', 'bool');
        $resolver->setAllowedTypes('version', ['null', 'int']);
    }
}
