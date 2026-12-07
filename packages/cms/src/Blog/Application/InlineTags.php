<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Application;

use Cms89\Cms\Blog\Contracts\TaxonomyTerm as TermView;
use Cms89\Cms\Blog\Domain\TagName;
use Cms89\Cms\Blog\Domain\TaxonomyRepository;
use Cms89\Cms\Blog\Domain\TaxonomyTerm;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\String\Slugger\SluggerInterface;

final readonly class InlineTags
{
    public function __construct(
        private TaxonomyRepository $terms,
        private SluggerInterface $slugger,
        private LockFactory $locks,
    ) {
    }

    /** @return list<TermView> */
    public function search(string $search = '', int $limit = 10): array
    {
        if (mb_strlen($search) > 100 || $limit < 1 || $limit > 20) {
            throw new UserFacingError('Choose a valid tag search and result limit.');
        }

        return array_map($this->view(...), $this->terms->matchingTags($search, $limit));
    }

    public function create(string $name): TermView
    {
        $name = TagName::normalize($name);
        $lock = $this->locks->createLock('cms89.blog.tags.manage', 30);
        if (!$lock->acquire()) {
            throw new TaxonomyConflict();
        }
        try {
            if (null !== $existing = $this->terms->tagByName($name)) {
                return $this->view($existing);
            }
            $base = trim(substr($this->slugger->slug($name)->lower()->toString(), 0, 100), '-');
            if ('' === $base) {
                $base = 'tag-'.bin2hex(random_bytes(6));
            }
            for ($number = 1; $number <= 100; ++$number) {
                $suffix = 1 === $number ? '' : '-'.$number;
                $slug = rtrim(substr($base, 0, 100 - strlen($suffix)), '-').$suffix;
                $term = new TaxonomyTerm('tag', $name, $slug);
                if ($this->terms->insert($term)) {
                    return $this->view($term);
                }
                if (null !== $existing = $this->terms->tagByName($name)) {
                    return $this->view($existing);
                }
            }

            throw new UserFacingError('Could not create this tag. Try a more specific name.');
        } finally {
            $lock->release();
        }
    }

    private function view(TaxonomyTerm $term): TermView
    {
        return new TermView($term->getId(), $term->getType(), $term->getName(), $term->getSlug(), $term->getVersion());
    }
}
