<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Contracts;

interface PublicationQueue
{
    /**
     * List scheduled publications, with those needing attention first.
     *
     * @return list<array{title:string,type:string,id:string,at:\DateTimeImmutable,status:'scheduled'|'due'|'failed'|'paused',error:?string}>
     */
    public function list(int $limit, int $offset = 0): array;

    /**
     * @param list<string> $ids
     *
     * @return array<string, array{at:\DateTimeImmutable,status:'scheduled'|'due'|'failed'|'paused'}>
     */
    public function forContent(string $type, array $ids): array;
}
