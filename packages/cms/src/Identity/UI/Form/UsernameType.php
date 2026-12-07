<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class UsernameType extends AbstractType
{
    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'label' => 'Username',
            'empty_data' => '',
            'help' => 'Your unique public name, shown with comments. Use 3–40 letters, numbers, underscores or hyphens. Usernames are saved in lowercase.',
            'attr' => ['autocomplete' => 'nickname', 'autocapitalize' => 'none', 'spellcheck' => 'false', 'minlength' => 3, 'maxlength' => 40],
            'constraints' => [
                new Assert\NotBlank(),
                new Assert\Length(min: 3, max: 40),
                new Assert\Regex('/^[a-z0-9][a-z0-9_-]{2,39}$/iD', message: 'Start your username with a letter or number, and use only letters, numbers, underscores or hyphens.'),
            ],
        ]);
    }

    public function getParent(): string
    {
        return TextType::class;
    }
}
