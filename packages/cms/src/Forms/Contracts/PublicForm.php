<?php

declare(strict_types=1);

namespace Cms89\Cms\Forms\Contracts;

/**
 * A form anyone can send, such as a contact form or account sign-up, as protections see it.
 *
 * A form type becomes public with the `public_form` option, set to its purpose. The CMS then adds
 * an unmapped `protection` group after the form's fields, lets every PublicFormProtection add its
 * own fields there, and runs their checks once the form's own constraints pass.
 */
final readonly class PublicForm
{
    /** The form option that makes a form public, set to its purpose. */
    public const string OPTION = 'public_form';
    /** The form option for a form shown in another language than the site's, such as a plugin with its own. */
    public const string LANGUAGE_OPTION = 'public_form_language';
    /** The child holding every protection's fields. Templates render it above the submit button. */
    public const string GROUP = 'protection';

    /**
     * @param string $purpose  what the form does, such as `contact` or `register`: lowercase letters, digits and
     *                         underscores, 32 at most. Protections may pass it on, as a CAPTCHA's action for example.
     * @param string $language the form's language, for the labels and messages visitors see: the site's, unless
     *                         the form sets the `public_form_language` option, as Classifieds does with its board's
     */
    public function __construct(public string $purpose, public string $language)
    {
        if (!self::isPurpose($purpose)) {
            throw new \InvalidArgumentException('A public form purpose uses lowercase letters, digits and underscores, 32 at most.');
        }
        if (!self::isLanguage($language)) {
            throw new \InvalidArgumentException('A public form language is a language code, such as "fr" or "pt_BR".');
        }
    }

    public static function isPurpose(mixed $purpose): bool
    {
        return is_string($purpose) && 1 === preg_match('/^[a-z][a-z0-9_]{0,31}$/D', $purpose);
    }

    /** A language code that the translator and verification widgets accept, such as "fr", "pt_BR" or "pt-br". */
    public static function isLanguage(mixed $language): bool
    {
        return is_string($language) && 1 === preg_match('/^[a-z]{2,3}(?:[-_][a-zA-Z]{2,4})?$/D', $language);
    }
}
