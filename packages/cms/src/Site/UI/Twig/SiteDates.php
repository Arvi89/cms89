<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Twig;

use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Symfony\Contracts\Translation\TranslatorInterface;
use Twig\Attribute\AsTwigFilter;
use Twig\Environment;
use Twig\Extension\CoreExtension;

/** Dates on public pages, written the way the site's language writes them. The words live in site_dates translations. */
final readonly class SiteDates
{
    private const array MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    public function __construct(private SiteIdentityProvider $site, private TranslatorInterface $translator)
    {
    }

    /** "December 9, 2026" on an English site, "9 décembre 2026" or "1er janvier 2027" on a French one; with $time, the hour follows. */
    #[AsTwigFilter('site_date', needsEnvironment: true)]
    public function format(Environment $twig, \DateTimeInterface|string|int|null $date, bool $time = false): string
    {
        $date = $twig->getExtension(CoreExtension::class)->convertDate($date);
        $locale = $this->site->language();
        // The first of the month has a pattern of its own, since French writes it "1er janvier".
        $day = $this->translator->trans(1 === (int) $date->format('j') ? '%month% 1, %year%' : '%month% %day%, %year%', [
            '%month%' => $this->translator->trans(self::MONTHS[(int) $date->format('n') - 1], domain: 'site_dates', locale: $locale),
            '%day%' => $date->format('j'),
            '%year%' => $date->format('Y'),
        ], 'site_dates', $locale);

        return $time ? $this->translator->trans('%date%, %time%', ['%date%' => $day, '%time%' => $date->format('H:i')], 'site_dates', $locale) : $day;
    }
}
