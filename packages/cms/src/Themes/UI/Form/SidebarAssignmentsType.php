<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class SidebarAssignmentsType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        foreach ($options['contexts'] as $name => $definition) {
            $row = $options['single_region'] ? $builder : $builder->create($name, FormType::class, ['label' => false]);
            foreach ($options['regions'] as $area => $region) {
                if (!in_array($name, $region['contexts'], true)) {
                    continue;
                }
                $choices = $region['choices'];
                if ('home' === $name && [] !== array_intersect(['page', 'archive'], $region['contexts'])) {
                    unset($choices['Theme layout']);
                    $choices = ['Follow page or archive rule' => 'theme', ...$choices];
                }
                $row->add($options['single_region'] ? $name : $area, ChoiceType::class, [
                    'label' => $options['single_region'] ? $definition['label'] : $region['label'],
                    'help' => $options['single_region'] ? $definition['help'] : null,
                    'choices' => $choices, 'placeholder' => false,
                ]);
            }
            if (!$options['single_region']) {
                $builder->add($row);
            }
        }
        if ($options['can_publish']) {
            $builder->add('publish', SubmitType::class, ['label' => 'Publish sidebars', 'attr' => ['value' => '1']]);
        }
        $builder->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]])
            ->add('returnTo', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Choice(choices: ['sidebars', 'areas'])]])
            ->add('variation', HiddenType::class, ['required' => false, 'constraints' => [new Assert\Regex('/^[a-f0-9]{32}$/D')]])
            ->add('region', HiddenType::class, ['required' => false, 'empty_data' => null, 'constraints' => [new Assert\Choice(choices: array_keys($options['regions']))]]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setRequired(['contexts', 'regions', 'single_region']);
        $resolver->setDefault('can_publish', false);
        $resolver->setAllowedTypes('can_publish', 'bool');
        $resolver->setAllowedTypes('single_region', 'bool');
        $resolver->setAllowedTypes('contexts', 'array');
        $resolver->setAllowedTypes('regions', 'array');
    }
}
