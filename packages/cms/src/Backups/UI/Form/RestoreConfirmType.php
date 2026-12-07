<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\PasswordType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Security\Core\Validator\Constraints\UserPassword;
use Symfony\Component\Validator\Constraints as Assert;

final class RestoreConfirmType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('confirm', CheckboxType::class, ['label' => 'Replace this site’s content with the reviewed archive.', 'constraints' => [new Assert\IsTrue()]])
            ->add('password', PasswordType::class, ['label' => 'Your current password', 'attr' => ['autocomplete' => 'current-password'], 'constraints' => [new Assert\NotBlank(), new UserPassword()]])
            ->add('restore', SubmitType::class, ['label' => 'Restore content']);
    }
}
