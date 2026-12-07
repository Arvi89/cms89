<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\FileType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Validator\Constraints as Assert;

final class RestoreUploadType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('archive', FileType::class, ['label' => 'CMS89 content archive', 'mapped' => false, 'attr' => ['accept' => '.zip,application/zip'], 'constraints' => [new Assert\NotNull(), new Assert\File(maxSize: 268435456)]])
            ->add('review', SubmitType::class, ['label' => 'Review archive']);
    }
}
