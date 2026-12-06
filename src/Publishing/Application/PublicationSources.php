<?php

declare(strict_types=1);

namespace App\Publishing\Application;

use App\Publishing\Contracts\PublicationSource;
use App\Publishing\Contracts\ReviewDraft;
use App\Publishing\Contracts\ReviewDrafts;
use App\Publishing\Contracts\ReviewDraftSource;
use App\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(ReviewDrafts::class)]
final readonly class PublicationSources implements ReviewDrafts
{
    private array $sources;

    public function __construct(#[AutowireIterator('app.publication_source')] iterable $sources)
    {
        $indexed = [];
        foreach ($sources as $source) {
            $type = $source->type();
            if (isset($indexed[$type])) {
                throw new \LogicException('Duplicate publication source.');
            }
            $indexed[$type] = $source;
        }
        $this->sources = $indexed;
    }

    public function get(string $type): PublicationSource
    {
        return $this->sources[$type] ?? throw new UserFacingError('This content cannot be scheduled or shared.');
    }

    public function find(string $type, string $id): ?ReviewDraft
    {
        $source = $this->sources[$type] ?? null;

        return $source instanceof ReviewDraftSource ? $source->reviewDraft($id) : null;
    }
}
