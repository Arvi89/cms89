<?php

declare(strict_types=1);

namespace App\Tests\Infrastructure;

use Cms89\Cms\Shared\Http\ContentHashVersionStrategy;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Asset\Packages;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\Filesystem\Filesystem;

final class ContentHashVersionStrategyTest extends KernelTestCase
{
    private string $directory;

    protected function setUp(): void
    {
        $this->directory = sys_get_temp_dir().'/cms89-assets-'.bin2hex(random_bytes(6));
        (new Filesystem())->mkdir($this->directory.'/bundles/sample');
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->directory);
        parent::tearDown();
    }

    public function testTemplatesGetContentVersionedUrlsForPublicFiles(): void
    {
        $packages = self::getContainer()->get(Packages::class);
        $url = $packages->getUrl('bundles/cms89cms/navigation.js');
        $hash = substr(hash_file('xxh128', self::getContainer()->getParameter('kernel.project_dir').'/public/bundles/cms89cms/navigation.js'), 0, 12);

        self::assertSame('/bundles/cms89cms/navigation.js?v='.$hash, $url);
        self::assertSame('/missing-file.js', $packages->getUrl('missing-file.js'), 'Unknown files are linked without a version.');
    }

    public function testEditingAFileChangesItsVersion(): void
    {
        $file = $this->directory.'/bundles/sample/app.css';
        file_put_contents($file, 'body{color:red}');
        $first = (new ContentHashVersionStrategy($this->directory, new ArrayAdapter()))->applyVersion('bundles/sample/app.css');

        file_put_contents($file, 'body{color:blue}');
        touch($file, time() + 10);
        clearstatcache();
        $second = (new ContentHashVersionStrategy($this->directory, new ArrayAdapter()))->applyVersion('/bundles/sample/app.css');

        self::assertMatchesRegularExpression('#^bundles/sample/app\.css\?v=[0-9a-f]{12}$#', $first);
        self::assertNotSame(substr($first, -12), substr($second, -12));
    }

    public function testPathsOutsideThePublicDirectoryAreNotRead(): void
    {
        file_put_contents($this->directory.'/../cms89-outside.css', 'secret');
        try {
            $strategy = new ContentHashVersionStrategy($this->directory, new ArrayAdapter());

            self::assertSame('', $strategy->getVersion('../cms89-outside.css'));
        } finally {
            unlink($this->directory.'/../cms89-outside.css');
        }
    }
}
