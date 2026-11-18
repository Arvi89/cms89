<?php

declare(strict_types=1);

namespace App\Tests\Identity\Infrastructure\Security;

use PHPUnit\Framework\Attributes\PreserveGlobalState;
use PHPUnit\Framework\Attributes\RunInSeparateProcess;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Session\Session;
use Symfony\Component\HttpFoundation\Session\Storage\Handler\NativeFileSessionHandler;
use Symfony\Component\HttpFoundation\Session\Storage\NativeSessionStorageFactory;

final class NativeSessionRetentionTest extends KernelTestCase
{
    #[RunInSeparateProcess]
    #[PreserveGlobalState(false)]
    public function testNativeCleanupRetainsAWorkingSessionPastThePhpDefaultAndExpiresOldData(): void
    {
        self::bootKernel();
        $container = self::getContainer();
        $basePath = $container->getParameter('session.save_path');
        $options = $container->getParameter('session.storage.options');
        // Cache rebuilds must never remove sign-ins.
        self::assertStringNotContainsString('/cache/', $basePath);
        $directory = $basePath.'/retention-'.bin2hex(random_bytes(8));
        $factory = new NativeSessionStorageFactory($options, new NativeFileSessionHandler($directory));
        $request = Request::create('https://localhost/');
        $recentId = bin2hex(random_bytes(16));
        $expiredId = bin2hex(random_bytes(16));
        $recentFile = $directory.'/sess_'.$recentId;
        $expiredFile = $directory.'/sess_'.$expiredId;
        try {
            $recent = new Session($factory->createStorage($request));
            $recent->setId($recentId);
            $recent->set('signed-in', 'retained');
            $recent->save();
            self::assertSame(0, session_get_cookie_params()['lifetime']);

            $expired = new Session($factory->createStorage($request));
            $expired->setId($expiredId);
            $expired->set('signed-in', 'expired');
            $expired->save();
            touch($recentFile, time() - 30 * 60);
            touch($expiredFile, time() - $options['gc_maxlifetime'] - 60);

            $collector = new Session($factory->createStorage($request));
            $collector->setId(bin2hex(random_bytes(16)));
            $collector->start();
            self::assertNotFalse(session_gc());
            $collector->save();
            clearstatcache();

            self::assertFileExists($recentFile);
            self::assertFileDoesNotExist($expiredFile);
            $restored = new Session($factory->createStorage($request));
            $restored->setId($recentId);
            self::assertSame('retained', $restored->get('signed-in'));
            $restored->save();
        } finally {
            if (PHP_SESSION_ACTIVE === session_status()) {
                session_write_close();
            }
            foreach (glob($directory.'/sess_*') ?: [] as $file) {
                unlink($file);
            }
            rmdir($directory);
        }
    }
}
