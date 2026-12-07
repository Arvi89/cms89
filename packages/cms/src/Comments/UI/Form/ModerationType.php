<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Validator\Constraints as Assert;

/** @extends AbstractType<array<string, mixed>> */
final class ModerationType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('version', HiddenType::class, [
            'constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[1-9][0-9]{0,9}$/D')],
        ])
            ->add('status', HiddenType::class, [
                'required' => false, 'empty_data' => 'review',
                'constraints' => [new Assert\Choice(choices: ['review', 'pending', 'approved', 'spam', 'trash', 'all'])],
            ])
            ->add('page', HiddenType::class, [
                'required' => false, 'empty_data' => '1',
                'constraints' => [new Assert\Regex('/^[1-9][0-9]{0,5}$/D'), new Assert\Range(min: 1, max: 100000)],
            ])
            ->add('focused', HiddenType::class, [
                'required' => false, 'empty_data' => '0',
                'constraints' => [new Assert\Choice(choices: ['0', '1'])],
            ]);
    }
}
