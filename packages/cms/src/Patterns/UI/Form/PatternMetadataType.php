<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Validator\Constraints as Assert;

final class PatternMetadataType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('name', TextType::class, ['label' => 'Pattern name', 'constraints' => [new Assert\NotBlank(), new Assert\Length(max: 120)]])->add('version', HiddenType::class, ['constraints' => [new Assert\Positive()]]);
    }
}
