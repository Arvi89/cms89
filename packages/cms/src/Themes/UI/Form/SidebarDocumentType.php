<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\CallbackTransformer;
use Symfony\Component\Form\Exception\TransformationFailedException;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormBuilderInterface;

final class SidebarDocumentType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->addModelTransformer(new CallbackTransformer(
            static fn (mixed $document): string => json_encode($document ?? ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph']]], JSON_THROW_ON_ERROR),
            static function (mixed $value): array {
                if (!is_string($value) || strlen($value) > 250000) {
                    throw new TransformationFailedException('The content is too large.');
                }
                try {
                    $document = json_decode($value, true, 64, JSON_THROW_ON_ERROR);
                } catch (\JsonException $error) {
                    throw new TransformationFailedException('The content could not be read.', previous: $error);
                }
                if (!is_array($document)) {
                    throw new TransformationFailedException('The content could not be read.');
                }

                return $document;
            },
        ));
    }

    public function getParent(): string
    {
        return HiddenType::class;
    }
}
