<?php

declare(strict_types=1);

namespace App\Tests\Backups;

use Cms89\Cms\Backups\UI\Http\ProtectRestoreCredentials;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\HttpKernelInterface;
use Symfony\Component\HttpKernel\Profiler\Profiler;
use Symfony\Component\HttpKernel\Profiler\ProfilerStorageInterface;

final class ProtectRestoreCredentialsTest extends KernelTestCase
{
    public static function requests(): iterable
    {
        $id = str_repeat('a', 32);
        yield 'confirmation' => ['POST', '/admin/backups/review/'.$id, false];
        yield 'encoded confirmation path' => ['POST', '/admin/backups/review/%61'.substr($id, 1), false];
        yield 'confirmation with trailing slash' => ['POST', '/admin/backups/review/'.$id.'/', false];
        yield 'review page' => ['GET', '/admin/backups/review/'.$id, true];
        yield 'review recheck' => ['POST', '/admin/backups/review/'.$id.'/recheck', true];
        yield 'review discard' => ['POST', '/admin/backups/review/'.$id.'/discard', true];
        yield 'backup upload' => ['POST', '/admin/backups', true];
        yield 'other route' => ['POST', '/admin/elsewhere', true];
    }

    #[DataProvider('requests')]
    public function testOnlyRestoreConfirmationDisablesProfiling(string $method, string $path, bool $enabled): void
    {
        $profiler = new Profiler($this->createStub(ProfilerStorageInterface::class));
        $event = new RequestEvent($this->createStub(HttpKernelInterface::class), Request::create($path, $method), HttpKernelInterface::MAIN_REQUEST);

        (new ProtectRestoreCredentials($profiler))($event);

        self::assertSame($enabled, $profiler->isEnabled());
    }
}
