<?php

declare(strict_types=1);

namespace App\Tests\Site\UI;

use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Cms89\Cms\Site\UI\Twig\SiteDates;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Contracts\Translation\TranslatorInterface;
use Twig\Environment;
use Twig\Loader\ArrayLoader;

final class SiteDatesTest extends KernelTestCase
{
    public function testDatesAreWrittenTheWayTheSiteLanguageWritesThem(): void
    {
        $twig = new Environment(new ArrayLoader());
        self::assertSame('December 9, 2026', $this->dates('en')->format($twig, '2026-12-09'));
        self::assertSame('January 1, 2027, 08:05', $this->dates('en')->format($twig, '2027-01-01 08:05', true));
        self::assertSame('9 décembre 2026', $this->dates('fr')->format($twig, '2026-12-09'));
        // French writes the first of the month as an ordinal.
        self::assertSame('1er janvier 2027 à 08:05', $this->dates('fr')->format($twig, '2027-01-01 08:05', true));
        self::assertSame('11 janvier 2027', $this->dates('fr')->format($twig, '2027-01-11'));
    }

    private function dates(string $language): SiteDates
    {
        $site = $this->createStub(SiteIdentityProvider::class);
        $site->method('language')->willReturn($language);

        return new SiteDates($site, self::getContainer()->get(TranslatorInterface::class));
    }
}
