<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\ColorType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class ThemeDesignType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        foreach ($options['controls'] as $name => $control) {
            $field = [
                'label' => $control['label'],
                'help' => $control['help'],
                'translation_domain' => false,
            ];
            switch ($control['type']) {
                case 'color':
                    $type = ColorType::class;
                    $field += [
                        'html5' => true,
                        'constraints' => [new Assert\NotBlank(), new Assert\Regex('/^#[a-f0-9]{6}$/iD')],
                    ];
                    break;
                case 'select':
                    $type = ChoiceType::class;
                    $field += [
                        'choices' => array_map(strval(...), array_keys($control['options'])),
                        'choice_label' => static fn (string $value): string => $control['options'][$value],
                        'choice_translation_domain' => false,
                    ];
                    break;
                case 'boolean':
                    $type = CheckboxType::class;
                    $field += ['required' => false];
                    break;
                case 'text':
                    $type = TextType::class;
                    $field += [
                        'required' => false, 'empty_data' => '',
                        'attr' => ['maxlength' => $control['maxLength']],
                        'constraints' => [new Assert\Length(max: $control['maxLength'])],
                    ];
                    break;
                default:
                    throw new \InvalidArgumentException('Unsupported theme control type.');
            }
            $builder->add($name, $type, $field);
        }
        $builder->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefault('controls', []);
        $resolver->setAllowedTypes('controls', 'array');
    }
}
