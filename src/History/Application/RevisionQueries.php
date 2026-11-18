<?php

declare(strict_types=1);

namespace App\History\Application;

use App\History\Contracts\RevisionDocument;
use App\History\Contracts\RevisionMissing;
use App\History\Contracts\RevisionView;
use App\History\Domain\Revision;
use App\History\Domain\RevisionRepository;

final readonly class RevisionQueries
{
    public function __construct(private RevisionRepository $revisions, private RevisionSources $sources)
    {
    }

    public function current(string $type, string $id): RevisionDocument
    {
        return $this->sources->get($type)->current($id);
    }

    /** @return list<RevisionView> */
    public function list(string $type, string $id): array
    {
        $this->current($type, $id);

        return array_map($this->view(...), $this->revisions->forContent($type, $id));
    }

    public function get(string $type, string $id, string $revisionId): RevisionView
    {
        $this->current($type, $id);

        return $this->view($this->revisions->find($type, $id, $revisionId) ?? throw new RevisionMissing());
    }

    private function view(Revision $revision): RevisionView
    {
        return new RevisionView(
            $revision->id, $revision->contentVersion, $revision->snapshot,
            $revision->status, $revision->actorId, $revision->createdAt,
        );
    }
}
