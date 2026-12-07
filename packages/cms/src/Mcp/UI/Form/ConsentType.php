<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Form\FormBuilderInterface;

/**
 * What the editor allows an AI app on the sign-in page. The defaults suit an assistant that writes drafts.
 *
 * @extends AbstractType<array<string, mixed>>
 */
final class ConsentType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->add('permissions', ChoiceType::class, ['label' => 'It can', 'expanded' => true, 'choices' => ['Read your pages, posts and media' => 'read', 'Read, and write drafts for you to review' => 'draft', 'Read, write drafts and share preview links' => 'preview'], 'data' => 'draft', 'help' => 'It can never publish, delete, or change settings and accounts. Anyone with a preview link can read that draft.'])
            ->add('days', ChoiceType::class, ['label' => 'Stay connected for', 'choices' => ['30 days' => 30, '90 days' => 90, '1 year' => 365], 'data' => 90, 'help' => 'You can disconnect it at any time under Extensions → AI connections.'])
            ->add('allow', SubmitType::class, ['label' => 'Allow', 'attr' => ['class' => 'button']])
            ->add('deny', SubmitType::class, ['label' => 'Cancel', 'validate' => false, 'attr' => ['class' => 'button button-secondary']]);
    }
}
