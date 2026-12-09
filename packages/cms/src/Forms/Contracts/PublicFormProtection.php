<?php

declare(strict_types=1);

namespace Cms89\Cms\Forms\Contracts;

use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;

/**
 * Guards every public form: the CMS's honeypot, a plugin's CAPTCHA, and so on.
 *
 * Implementations are tagged automatically. They run in tag priority order, highest first, set with
 * #[AsTaggedItem(priority: …)]: cheap local checks should come before ones that call a remote service.
 */
interface PublicFormProtection
{
    public const string TAG = 'cms89.public_form_protection';

    /**
     * Add this protection's fields to the form's protection group, or nothing while it is switched off.
     * The fields are unmapped and their labels are shown as given, so translate them into the form's language.
     *
     * @param FormBuilderInterface<mixed> $group
     */
    public function buildForm(FormBuilderInterface $group, PublicForm $form): void;

    /**
     * Check a submission whose own fields are valid. Return why it is refused, in the form's language, or null
     * to let it through. A refusal stops the protections after this one, and the form keeps what was written.
     * Fields this protection did not add, such as one left from a page shown before it was switched off, are
     * ignored by the form: use $group->has() before reading one.
     *
     * @param FormInterface<mixed> $group
     */
    public function verify(FormInterface $group, PublicForm $form): ?string;
}
