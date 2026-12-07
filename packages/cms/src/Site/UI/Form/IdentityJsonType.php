<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\CallbackTransformer;
use Symfony\Component\Form\Exception\TransformationFailedException;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormBuilderInterface;

final class IdentityJsonType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder->addModelTransformer(new CallbackTransformer(
            static fn (mixed $value): string => json_encode($value, JSON_THROW_ON_ERROR),
            static function (mixed $value): ?array {
                if (!is_string($value) || strlen($value) > 25000) {
                    throw new TransformationFailedException('This site setting is too large.');
                }
                try {
                    $data = json_decode($value, true, 16, JSON_THROW_ON_ERROR);
                } catch (\JsonException $error) {
                    throw new TransformationFailedException('This site setting could not be read.', previous: $error);
                }
                if (null !== $data && !is_array($data)) {
                    throw new TransformationFailedException('Choose a valid site setting.');
                }

                return $data;
            },
        ));
    }

    public function getParent(): string
    {
        return HiddenType::class;
    }
}
