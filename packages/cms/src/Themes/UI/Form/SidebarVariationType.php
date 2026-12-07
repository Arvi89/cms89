<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class SidebarVariationType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('name', TextType::class, [
            'label' => 'Sidebar name', 'attr' => ['maxlength' => 80, 'placeholder' => 'For example, Support'],
            'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 80)],
        ]);
        if ($options['creating']) {
            if (count($options['regions']) > 1) {
                $builder->add('area', ChoiceType::class, ['label' => 'Sidebar region', 'choices' => array_keys($options['regions']), 'choice_label' => static fn (string $area): string => $options['regions'][$area], 'placeholder' => false, 'help' => 'Choose where this shared arrangement belongs.']);
            }
            $builder->add('copyDefault', CheckboxType::class, ['label' => 'Start with the default sidebar blocks', 'required' => false]);
        }
        $builder->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefault('creating', true);
        $resolver->setDefault('regions', []);
        $resolver->setAllowedTypes('regions', 'array');
        $resolver->setAllowedTypes('creating', 'bool');
    }
}
