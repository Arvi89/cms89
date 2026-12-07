<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\UI\Form;

use Cms89\Cms\Content\Application\PageInput;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class PageType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('title', TextType::class, [
                'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 200)],
            ])
            ->add('slug', TextType::class, [
                'help' => 'Example: about-us. This becomes the public URL.',
                'disabled' => $options['fixed_route'],
                'constraints' => [
                    new Assert\NotBlank(),
                    new Assert\Length(max: 160),
                    new Assert\Regex(pattern: '/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', message: 'Use lowercase letters, numbers, and single hyphens.'),
                ],
            ])
            ->add('showTitle', CheckboxType::class, ['required' => false, 'label' => 'Show page title'])
            ->add('showDate', CheckboxType::class, ['required' => false, 'label' => 'Show publication date'])
            ->add('content', TextareaType::class, [
                'attr' => ['rows' => 16],
                'help' => 'Plain text. Line breaks are preserved.',
                'constraints' => [new Assert\NotBlank()],
            ]);
        if (null !== $options['version']) {
            $builder->add('version', HiddenType::class, [
                'mapped' => false,
                'data' => (string) $options['version'],
                'constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[1-9][0-9]{0,9}$/D')],
            ]);
        }
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['data_class' => PageInput::class, 'version' => null, 'fixed_route' => false]);
        $resolver->setAllowedTypes('version', ['null', 'int']);
        $resolver->setAllowedTypes('fixed_route', 'bool');
    }
}
