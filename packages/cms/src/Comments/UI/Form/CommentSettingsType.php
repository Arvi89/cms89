<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\IntegerType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Validator\Constraints as Assert;

/** @extends AbstractType<array<string, mixed>> */
final class CommentSettingsType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('requireApproval', ChoiceType::class, [
                'label' => 'New comments',
                'choices' => ['Require administrator approval' => true, 'Publish immediately' => false],
                'choice_value' => static fn (?bool $choice): string => null === $choice ? '' : ($choice ? 'approval' : 'immediate'),
                'help' => 'Applies to future submissions. Existing comments keep their current status. With immediate publication, comments are visible before any background review finishes.',
                'constraints' => [new Assert\NotNull()],
            ])
            ->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]]);
        foreach ([
            'cooldownSeconds' => ['Minimum gap (seconds)', 0, 60, 'Time between successful comments from one account. Use 0 for no extra gap.'],
            'minuteLimit' => ['Submissions per minute', 1, 60, 'Valid-form attempts per account, across all posts, including failed verification.'],
            'hourlyLimit' => ['Submissions per hour', 1, 3000, 'Stops sustained posting. Must be at least the per-minute limit.'],
            'duplicateWindowMinutes' => ['Prevent identical repeats for (minutes)', 0, 60, 'The same account cannot repeat identical text on the same post during this window. Use 0 to allow repeats.'],
            'ipMinuteLimit' => ['Network submissions per minute', 10, 10000, 'A higher shared limit for accounts using the same network address.'],
            'ipHourlyLimit' => ['Network submissions per hour', 10, 50000, 'Must be at least the account hourly limit and network minute limit.'],
        ] as $name => [$label, $min, $max, $help]) {
            $builder->add($name, IntegerType::class, [
                'label' => $label, 'help' => $help,
                'attr' => ['min' => $min, 'max' => $max, 'inputmode' => 'numeric'],
                'invalid_message' => 'Enter a whole number.',
                'constraints' => [new Assert\NotNull(), new Assert\Range(min: $min, max: $max)],
            ]);
        }
    }
}
