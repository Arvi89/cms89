<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;

/** @extends AbstractType<CommentInput> */
final class CommentType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('authorName', TextType::class, [
                'label' => 'Commenting as',
                'disabled' => $options['identity_locked'],
                'empty_data' => '',
                'help' => 'Your unique account username is shown with your comment. Change it in My account. Your email stays private.',
                'attr' => ['maxlength' => 40, 'autocomplete' => 'nickname', 'readonly' => $options['identity_locked']],
            ])
            ->add('body', TextareaType::class, [
                'label' => 'Your comment',
                'empty_data' => '',
                'help' => $options['require_approval']
                    ? 'Plain text, up to 5,000 characters. Comments appear after administrator approval.'
                    : 'Plain text, up to 5,000 characters. Comments appear immediately and may be moderated.',
                'attr' => ['maxlength' => 5000, 'rows' => 5, 'placeholder' => 'Add to the conversation…'],
            ]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => CommentInput::class, 'csrf_token_id' => 'blog_comment', 'identity_locked' => false, 'require_approval' => true,
            'public_form' => 'comment',
            // Labels, help texts and the placeholder are in the site's language: the pages showing this form run #[InSiteLanguage].
            'translation_domain' => 'site_comments',
        ]);
        $resolver->setAllowedTypes('identity_locked', 'bool');
        $resolver->setAllowedTypes('require_approval', 'bool');
    }
}
