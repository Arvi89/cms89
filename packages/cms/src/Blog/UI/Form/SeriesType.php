<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class SeriesType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('title', TextType::class, ['label' => 'Series title', 'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 100)], 'attr' => ['maxlength' => 100]])
            ->add('slug', TextType::class, ['label' => 'Series address', 'required' => false, 'empty_data' => '', 'help' => 'Leave empty to create an address from the title.', 'constraints' => [new Assert\Length(max: 100)]])
            ->add('description', TextareaType::class, ['label' => 'Introduction', 'required' => false, 'empty_data' => '', 'constraints' => [new Assert\Length(max: 1000)], 'attr' => ['rows' => 3, 'maxlength' => 1000]])
            ->add('order', HiddenType::class, ['required' => false, 'empty_data' => '', 'constraints' => [new Assert\Length(max: 16500), new Assert\Regex('/^[a-f0-9,]*$/D')]])
            ->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]+$/D')]]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['data_class' => SeriesInput::class]);
    }
}
