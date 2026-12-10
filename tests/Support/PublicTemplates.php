<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Cms89\Cms\Content\UI\Twig\DocumentLinks;
use Cms89\Cms\Site\Contracts\SiteIdentity;
use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Cms89\Cms\Site\UI\Twig\SiteDates;
use Symfony\Bridge\Twig\Extension\TranslationExtension;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Translation\IdentityTranslator;
use Twig\Environment;
use Twig\TwigFilter;
use Twig\TwigFunction;

/** What public templates ask of the site when a test renders them in a bare Twig environment: an English site. */
final class PublicTemplates
{
    public static function register(Environment $twig): void
    {
        $site = new class implements SiteIdentityProvider {
            public function get(): array
            {
                return [...SiteIdentity::defaults(), 'homeUrl' => '/'];
            }

            public function language(): string
            {
                return 'en';
            }
        };
        $translator = new IdentityTranslator();
        $twig->addExtension(new TranslationExtension($translator));
        $twig->addFunction(new TwigFunction('site_identity', $site->get(...)));
        $twig->addFunction(new TwigFunction('site_language', $site->language(...)));
        $twig->addFunction(new TwigFunction('document_link_leaves_site', (new DocumentLinks(new RequestStack()))->leavesSite(...)));
        $twig->addFilter(new TwigFilter('site_date', (new SiteDates($site, $translator))->format(...), ['needs_environment' => true]));
    }
}
