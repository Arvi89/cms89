<?php

declare(strict_types=1);

namespace Cms89\Cms\Forms\UI;

use Cms89\Cms\Forms\Contracts\PublicForm;
use Cms89\Cms\Forms\Contracts\PublicFormProtection;
use Symfony\Component\DependencyInjection\Attribute\AsTaggedItem;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Contracts\Translation\TranslatorInterface;

/**
 * A field people never see and automated senders fill in. Always on, and first: it costs nothing.
 *
 * A filled-in field refuses the submission with a message rather than pretending it was sent, so a person
 * whose browser filled it can send the form again: the field comes back empty.
 */
#[AsTaggedItem(priority: 1000)]
final readonly class Honeypot implements PublicFormProtection
{
    /** Not "website" or "url": browsers fill those from the visitor's contact card, and would be refused every time. */
    public const string FIELD = 'reference';

    public function __construct(private TranslatorInterface $translator)
    {
    }

    public function buildForm(FormBuilderInterface $group, PublicForm $form): void
    {
        $group->add(self::FIELD, TrapType::class, ['label' => $this->trans('Leave this field empty', $form)]);
    }

    public function verify(FormInterface $group, PublicForm $form): ?string
    {
        $value = $group->has(self::FIELD) ? $group->get(self::FIELD)->getData() : null;

        return is_string($value) && '' !== trim($value)
            ? $this->trans('A hidden anti-spam field was filled in, perhaps by your browser. Please send the form again.', $form)
            : null;
    }

    private function trans(string $message, PublicForm $form): string
    {
        return $this->translator->trans($message, domain: 'public_forms', locale: $form->language);
    }
}
