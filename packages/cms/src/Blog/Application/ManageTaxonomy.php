<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Application;

use Cms89\Cms\Blog\Contracts\TaxonomyTerm as TermView;
use Cms89\Cms\Blog\Domain\TagName;
use Cms89\Cms\Blog\Domain\TaxonomyRepository;
use Cms89\Cms\Blog\Domain\TaxonomyTerm;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Lock\LockFactory;

final readonly class ManageTaxonomy
{
    public function __construct(private TaxonomyRepository $terms, private LockFactory $locks)
    {
    }

    public function save(?string $id, string $type, string $name, string $slug, ?int $version = null): TermView
    {
        return $this->locked(fn (): TermView => $this->persist($id, $type, $name, $slug, $version));
    }

    private function persist(?string $id, string $type, string $name, string $slug, ?int $version): TermView
    {
        if ('tag' === $type) {
            $name = TagName::normalize($name);
            $named = $this->terms->tagByName($name);
            if (null !== $named && $named->getId() !== $id) {
                throw new UserFacingError('This tag name is already in use.');
            }
        }
        $existing = $this->terms->bySlug($type, trim($slug));
        if (null !== $existing && $existing->getId() !== $id) {
            throw new UserFacingError('This category or tag slug is already in use.');
        }
        if (null === $id) {
            $term = new TaxonomyTerm($type, $name, $slug);
        } else {
            $term = $this->terms->find($id) ?? throw new UserFacingError('This category or tag no longer exists.');
            if ($version !== $term->getVersion() || $type !== $term->getType()) {
                throw new TaxonomyConflict();
            }
            $term->revise($name, $slug);
        }
        $this->terms->save($term);

        return new TermView($term->getId(), $term->getType(), $term->getName(), $term->getSlug(), $term->getVersion());
    }

    public function delete(string $id, int $version): void
    {
        $this->locked(function () use ($id, $version): void {
            $this->remove($id, $version);
        });
    }

    private function remove(string $id, int $version): void
    {
        $term = $this->terms->find($id) ?? throw new UserFacingError('This category or tag no longer exists.');
        if ($version !== $term->getVersion()) {
            throw new TaxonomyConflict();
        }
        $this->terms->remove($term);
    }

    private function locked(callable $action): mixed
    {
        $lock = $this->locks->createLock('cms89.blog.tags.manage', 30);
        if (!$lock->acquire()) {
            throw new TaxonomyConflict();
        }
        try {
            return $action();
        } finally {
            $lock->release();
        }
    }
}
