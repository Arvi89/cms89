<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\Application;

use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\Exclude;

/** A staged table can be read again for validation, file inventory and transactional restore.
 *
 * @implements \IteratorAggregate<int, array>
 */
#[Exclude]
final readonly class ArchiveTable implements \IteratorAggregate
{
    public function __construct(public string $path)
    {
    }

    public static function write(string $path, iterable $rows): self
    {
        $stream = fopen($path, 'xb');
        if (false === $stream) {
            throw new \RuntimeException('The backup table could not be created.');
        }
        try {
            foreach ($rows as $row) {
                $line = json_encode($row, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE)."\n";
                if (fwrite($stream, $line) !== strlen($line)) {
                    throw new \RuntimeException('The backup table could not be written.');
                }
            }
        } finally {
            fclose($stream);
        }

        return new self($path);
    }

    public function getIterator(): \Traversable
    {
        $stream = fopen($this->path, 'rb');
        if (false === $stream) {
            throw new \RuntimeException('The staged backup table could not be opened.');
        }
        try {
            while (false !== ($line = fgets($stream))) {
                $row = json_decode($line, true, 128, JSON_THROW_ON_ERROR);
                if (!is_array($row)) {
                    throw new UserFacingError('Invalid content record.');
                }
                yield $row;
            }
            if (!feof($stream)) {
                throw new \RuntimeException('The staged backup table could not be read.');
            }
        } catch (\JsonException $error) {
            throw new UserFacingError('The archive contains invalid JSON.', previous: $error);
        } finally {
            fclose($stream);
        }
    }
}
