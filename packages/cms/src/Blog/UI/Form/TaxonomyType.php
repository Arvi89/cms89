<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class TaxonomyType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('name', TextType::class, ['empty_data' => '', 'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 100)], 'attr' => ['maxlength' => 100]])
            ->add('slug', TextType::class, ['empty_data' => '', 'help' => 'Used in this topic’s public archive URL.', 'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 100), new Assert\Regex('/^[a-z0-9]+(?:-[a-z0-9]+)*$/D')], 'attr' => ['maxlength' => 100]]);
        if (null !== $options['version']) {
            $builder->add('version', HiddenType::class, ['mapped' => false, 'data' => (string) $options['version'], 'constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[1-9][0-9]{0,9}$/D')]]);
        }
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['data_class' => TaxonomyInput::class, 'version' => null]);
        $resolver->setAllowedTypes('version', ['int', 'null']);
    }
}
