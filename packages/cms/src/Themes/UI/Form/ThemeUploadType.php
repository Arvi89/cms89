<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\FileType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Validator\Constraints as Assert;

final class ThemeUploadType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('archive', FileType::class, [
            'label' => 'Theme ZIP file',
            'help' => 'Up to 5 MB. A new theme stays inactive until you activate it. An update replaces the installed version.',
            'constraints' => [new Assert\NotNull(), new Assert\File(maxSize: '5M', extensions: ['zip'])],
            'attr' => ['accept' => '.zip,application/zip'],
        ]);
    }
}
