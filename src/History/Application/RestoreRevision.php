<?php

declare(strict_types=1);

namespace App\History\Application;

use App\History\Contracts\RevisionDocument;
use App\History\Contracts\RevisionMissing;
use App\History\Domain\RevisionRepository;

final readonly class RestoreRevision
{
    public function __construct(private RevisionRepository $revisions, private RevisionSources $sources)
    {
    }

    public function __invoke(string $type, string $id, string $revisionId, int $version): RevisionDocument
    {
        $source = $this->sources->get($type);
        $source->current($id);
        $revision = $this->revisions->find($type, $id, $revisionId) ?? throw new RevisionMissing();

        return $source->restore($id, $version, $revision->snapshot);
    }
}
