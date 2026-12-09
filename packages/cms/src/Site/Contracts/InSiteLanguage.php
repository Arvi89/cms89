<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

/**
 * The pages of this controller, or of this action, speak the language chosen in Site settings.
 *
 * While the action runs, the request locale and the translator follow the site's language. Form
 * labels and help texts are then translated into it through the form's `translation_domain`,
 * validation messages through the `validators` domain (Symfony's own messages included), and
 * `|trans` without a locale reads in it too. Use it on visitor-facing pages, such as sign-in
 * and account pages; the workspace keeps its own language.
 */
#[\Attribute(\Attribute::TARGET_CLASS | \Attribute::TARGET_METHOD)]
final class InSiteLanguage
{
}
