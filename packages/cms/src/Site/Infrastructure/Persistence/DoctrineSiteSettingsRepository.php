<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Infrastructure\Persistence;

use Cms89\Cms\Site\Contracts\Event\SiteLanguageChanged;
use Cms89\Cms\Site\Contracts\SettingsConflict;
use Cms89\Cms\Site\Contracts\SiteIdentity;
use Cms89\Cms\Site\Domain\SiteSettings;
use Cms89\Cms\Site\Domain\SiteSettingsRepository;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Contracts\EventDispatcher\EventDispatcherInterface;

#[AsAlias(SiteSettingsRepository::class)]
final readonly class DoctrineSiteSettingsRepository implements SiteSettingsRepository
{
    public function __construct(private EntityManagerInterface $em, private ?EventDispatcherInterface $events = null)
    {
    }

    public function get(): ?SiteSettings
    {
        return $this->em->find(SiteSettings::class, 'site');
    }

    public function save(SiteSettings $settings): void
    {
        $this->transactional(function () use ($settings): void {
            $original = $this->em->getUnitOfWork()->getOriginalEntityData($settings);
            $before = is_array($original['identity'] ?? null) && is_string($original['identity']['language'] ?? null)
                ? $original['identity']['language'] : SiteIdentity::defaults()['language'];
            $this->em->persist($settings);
            $this->em->flush();
            if ($before !== $settings->getLanguage()) {
                $this->events?->dispatch(new SiteLanguageChanged($before, $settings->getLanguage()));
            }
        });
    }

    public function transactional(callable $operation): mixed
    {
        try {
            return $this->em->getConnection()->transactional(static fn (): mixed => $operation());
        } catch (\Throwable $error) {
            // A rolled-back save must not leave unsaved settings in memory for the rest of the request.
            $this->em->clear();

            throw $error instanceof OptimisticLockException || $error instanceof UniqueConstraintViolationException ? new SettingsConflict() : $error;
        }
    }
}
