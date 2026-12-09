<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\EventListener;

use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\ControllerEvent;
use Symfony\Component\Translation\LocaleSwitcher;

/** Switches to the site's language before an action marked #[InSiteLanguage] handles its form or renders. */
#[AsEventListener]
final readonly class SpeakSiteLanguage
{
    public function __construct(private SiteIdentityProvider $site, private LocaleSwitcher $locales)
    {
    }

    public function __invoke(ControllerEvent $event): void
    {
        if (!$event->isMainRequest() || [] === $event->getAttributes(InSiteLanguage::class)) {
            return;
        }
        $language = $this->site->language();
        $event->getRequest()->setLocale($language);
        // The translator, and through it the validator, keep this language until the request ends.
        $this->locales->setLocale($language);
    }
}
