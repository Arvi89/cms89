<?php

declare(strict_types=1);

namespace App\Patterns\Application;

use App\Content\Contracts\DocumentFormat;
use App\Patterns\Contracts\PatternConflict;
use App\Patterns\Contracts\PatternLibrary;
use App\Patterns\Contracts\PatternMissing;
use App\Patterns\Contracts\PatternPage;
use App\Patterns\Contracts\PatternView;
use App\Patterns\Domain\Pattern;
use App\Patterns\Domain\PatternRepository;
use App\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PatternLibrary::class)]
final readonly class SavedPatterns implements PatternLibrary
{
    public function __construct(private PatternRepository $patterns, private DocumentFormat $documents)
    {
    }

    public function search(string $search = '', int $offset = 0, int $limit = 24): PatternPage
    {
        if (mb_strlen($search) > 100 || $offset < 0 || $offset > 100000 || $limit < 1 || $limit > 50) {
            throw new UserFacingError('Choose a valid search and page size.');
        }

        return new PatternPage(array_map(fn (Pattern $p): PatternView => $this->view($p, false), $this->patterns->search(trim($search), $offset, $limit)), $this->patterns->count(trim($search)), $offset, $limit);
    }

    public function get(string $id): PatternView
    {
        return $this->view($this->patterns->find($id) ?? throw new PatternMissing());
    }

    public function save(?string $id, int $version, string $name, array $document): PatternView
    {
        $document = $this->documents->normalize($document);
        if (null === $id) {
            if (0 !== $version) {
                throw new PatternConflict();
            }
            $pattern = new Pattern($name, $document);
        } else {
            $pattern = $this->existing($id, $version);
            $pattern->revise($name, $document);
        }
        $this->patterns->save($pattern);

        return $this->view($pattern);
    }

    public function rename(string $id, int $version, string $name): PatternView
    {
        $p = $this->existing($id, $version);
        $p->rename($name);
        $this->patterns->save($p);

        return $this->view($p);
    }

    public function remove(string $id, int $version): void
    {
        $this->patterns->remove($this->existing($id, $version));
    }

    private function existing(string $id, int $version): Pattern
    {
        $p = $this->patterns->find($id) ?? throw new PatternMissing();
        if ($version !== $p->getVersion()) {
            throw new PatternConflict();
        }

        return $p;
    }

    private function view(Pattern $p, bool $document = true): PatternView
    {
        return new PatternView($p->getId(), $p->getName(), $p->getVersion(), $p->getBlocks(), $p->getUpdatedAt()->format(DATE_ATOM), $document ? $p->getDocument() : null);
    }
}
