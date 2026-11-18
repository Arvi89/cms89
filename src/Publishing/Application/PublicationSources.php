<?php

declare(strict_types=1);

namespace App\Publishing\Application;

use App\Publishing\Contracts\PublicationSource;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

final readonly class PublicationSources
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
        return $this->sources[$type] ?? throw new \DomainException('This content cannot be scheduled or shared.');
    }
}
