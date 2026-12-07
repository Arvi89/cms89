<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Infrastructure\Sources;

use Cms89\Cms\History\Application\RevisionSources;
use Cms89\Cms\History\Contracts\RevisionContentMissing;
use Cms89\Cms\History\Contracts\RevisionSource;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(RevisionSources::class)]
final readonly class RegisteredRevisionSources implements RevisionSources
{
    /** @param iterable<RevisionSource> $sources */
    public function __construct(#[AutowireIterator('app.revision_source')] private iterable $sources)
    {
    }

    public function get(string $type): RevisionSource
    {
        $found = null;
        foreach ($this->sources as $source) {
            if ($source->name() === $type) {
                if (null !== $found) {
                    throw new \LogicException('Duplicate revision source: '.$type);
                }
                $found = $source;
            }
        }

        return $found ?? throw new RevisionContentMissing();
    }
}
