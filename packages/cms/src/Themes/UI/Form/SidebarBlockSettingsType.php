<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\IntegerType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class SidebarBlockSettingsType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        foreach ($options['fields'] as $name => $definition) {
            $field = [
                'label' => $definition['label'] ?? ucfirst($name),
                'help' => $definition['help'] ?? null,
                'translation_domain' => false,
            ];
            switch ($definition['type']) {
                case 'text':
                    $type = TextType::class;
                    $maximum = $definition['maxLength'] ?? 100;
                    $field += [
                        'required' => false, 'empty_data' => '',
                        'attr' => ['maxlength' => $maximum],
                        'constraints' => [new Assert\Length(max: $maximum)],
                    ];
                    break;
                case 'number':
                    $type = IntegerType::class;
                    $minimum = $definition['min'] ?? 1;
                    $maximum = $definition['max'] ?? 10;
                    $field += [
                        'attr' => ['min' => $minimum, 'max' => $maximum],
                        'constraints' => [new Assert\NotBlank(), new Assert\Range(min: $minimum, max: $maximum)],
                    ];
                    break;
                case 'boolean':
                    $type = CheckboxType::class;
                    $field += ['required' => false];
                    break;
                case 'select':
                    $type = ChoiceType::class;
                    $choices = $definition['options'];
                    $field += [
                        'choices' => array_map(strval(...), array_keys($choices)),
                        'choice_label' => static fn (string $value): string => $choices[$value],
                        'choice_translation_domain' => false,
                    ];
                    break;
                case 'document':
                    $type = SidebarDocumentType::class;
                    $field += ['invalid_message' => 'The content could not be read. Reload the editor and try again.'];
                    break;
                default:
                    throw new \InvalidArgumentException('Unsupported sidebar block field type.');
            }
            $builder->add($name, $type, $field);
        }
        $builder->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefault('fields', []);
        $resolver->setAllowedTypes('fields', 'array');
    }
}
