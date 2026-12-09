<?php

declare(strict_types=1);

namespace Cms89\Cms\Forms\UI;

use Cms89\Cms\Forms\Contracts\PublicForm;
use Cms89\Cms\Forms\Contracts\PublicFormProtection;
use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\Form\AbstractTypeExtension;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormEvent;
use Symfony\Component\Form\FormEvents;
use Symfony\Component\OptionsResolver\OptionsResolver;

/**
 * Adds the `public_form` option to every form. A form that sets it gets the protection group and its checks,
 * so marking a form is all it takes to protect it.
 */
final class PublicFormExtension extends AbstractTypeExtension
{
    /** After Symfony's validator (priority 0), so protections only see submissions that are otherwise valid. */
    private const int VERIFY_PRIORITY = -128;

    /** @param iterable<PublicFormProtection> $protections */
    public function __construct(
        #[AutowireIterator(PublicFormProtection::TAG)] private readonly iterable $protections,
        private readonly SiteIdentityProvider $site,
    ) {
    }

    public static function getExtendedTypes(): iterable
    {
        return [FormType::class];
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefault(PublicForm::OPTION, null);
        $resolver->setAllowedValues(PublicForm::OPTION, static fn (mixed $purpose): bool => null === $purpose || PublicForm::isPurpose($purpose));
        $resolver->setInfo(PublicForm::OPTION, 'What this form does, such as "contact", when anyone can send it. Adds the protection group and its checks.');
        $resolver->setDefault(PublicForm::LANGUAGE_OPTION, null);
        $resolver->setAllowedValues(PublicForm::LANGUAGE_OPTION, static fn (mixed $language): bool => null === $language || (is_string($language) && '' !== $language));
        $resolver->setInfo(PublicForm::LANGUAGE_OPTION, 'The language protections use for their labels and messages, when the form is not in the site\'s language.');
    }

    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        if (null === $options[PublicForm::OPTION]) {
            return;
        }
        $form = new PublicForm($options[PublicForm::OPTION], $options[PublicForm::LANGUAGE_OPTION] ?? $this->language());
        $group = $builder->create(PublicForm::GROUP, ProtectionType::class);
        // A disabled form, such as a contact form in an editor preview, cannot be sent: nothing to protect.
        if (!$options['disabled']) {
            foreach ($this->protections as $protection) {
                $protection->buildForm($group, $form);
            }
        }
        $builder->add($group);

        // This runs before the form type adds its own fields, so check the result once the form exists.
        $builder->addEventListener(FormEvents::PRE_SET_DATA, static function (FormEvent $event): void {
            $built = $event->getForm();
            if (!$built->isRoot()) {
                throw new \LogicException(sprintf('The public form "%s" must be the form that is submitted, not a field of another form.', $built->getName()));
            }
            if (!$built->get(PublicForm::GROUP)->getConfig()->getType()->getInnerType() instanceof ProtectionType) {
                throw new \LogicException(sprintf('The public form "%s" cannot have a field named "%s": it holds the form\'s protection.', $built->getName(), PublicForm::GROUP));
            }
        });
        $builder->addEventListener(FormEvents::POST_SUBMIT, function (FormEvent $event) use ($form): void {
            $submitted = $event->getForm();
            if (!$submitted->isValid()) {
                return;
            }
            foreach ($this->protections as $protection) {
                $refusal = $protection->verify($submitted->get(PublicForm::GROUP), $form);
                if (null !== $refusal) {
                    $submitted->addError(new FormError($refusal));

                    return;
                }
            }
        }, self::VERIFY_PRIORITY);
    }

    private function language(): string
    {
        $language = $this->site->get()['language'] ?? 'en';

        return is_string($language) && '' !== $language ? $language : 'en';
    }
}
