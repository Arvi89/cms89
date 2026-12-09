<?php

declare(strict_types=1);

namespace App\Tests\Backups;

use App\Tests\Support\TestDatabase;
use App\Tests\Support\TestNetwork;
use Cms89\Cms\Backups\Application\SiteBackups;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class BackupReviewTest extends WebTestCase
{
    private const PASSWORD = 'backup-test-password';
    private const CONFIRM = ['restore_confirm[confirm]' => '1', 'restore_confirm[password]' => self::PASSWORD];
    private const DOCUMENT = ['version' => 1, 'type' => 'doc', 'content' => [
        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'The original draft.']]],
    ]];

    private KernelBrowser $browser;
    private array $cleanup = [];

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        (self::getContainer()->get(CreateAdministrator::class))('backup-review@example.test', self::PASSWORD);
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'backup-review@example.test', '_password' => self::PASSWORD]);
        self::assertResponseRedirects();
    }

    protected function tearDown(): void
    {
        foreach ($this->cleanup as $path) {
            if (is_file($path) || is_link($path)) {
                unlink($path);
            }
        }
        parent::tearDown();
    }

    public function testRecheckingStaleReviewUsesTheSameArchiveAndRequiresFreshConfirmation(): void
    {
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Original page', 'review-page', self::DOCUMENT);
        $archive = $this->export();
        [$url, $staged] = $this->upload($archive);
        $expires = $this->browser->getSession()->get('backup_review')['expires'];
        $review = $this->browser->followRedirect();
        self::assertResponseIsSuccessful();
        $oldForm = $review->selectButton('Restore content')->form();

        self::getContainer()->get(PageEditor::class)->save($page->id, $page->version, 'Newer page', $page->slug, self::DOCUMENT);
        $this->browser->submit($oldForm, self::CONFIRM);
        self::assertResponseStatusCodeSame(409);
        self::assertSelectorTextContains('main [role="alert"]', 'The site changed since this review.');
        self::assertSelectorNotExists('input[name="restore_confirm[password]"]');
        self::assertFileExists($staged);
        self::assertSame('Newer page', self::getContainer()->get(PageEditor::class)->get($page->id)->title);

        $this->browser->request('POST', $url.'/recheck', ['_token' => 'invalid']);
        self::assertResponseStatusCodeSame(403);
        $this->browser->request('GET', $url);
        $this->browser->submitForm('Recheck archive');
        self::assertResponseRedirects($url, 303);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main > .notice[role="status"]', 'Archive rechecked.');
        self::assertInputValueSame('restore_confirm[password]', '');
        self::assertSelectorNotExists('input[name="restore_confirm[confirm]"][checked]');
        self::assertSame(hash_file('sha256', $archive), hash_file('sha256', $staged));
        self::assertSame($expires, $this->browser->getSession()->get('backup_review')['expires']);

        $this->browser->submit($oldForm, self::CONFIRM);
        self::assertResponseStatusCodeSame(422);
        self::assertSame('Newer page', self::getContainer()->get(PageEditor::class)->get($page->id)->title);

        $this->browser->request('GET', $url);
        $this->browser->enableProfiler();
        $this->browser->submitForm('Restore content', self::CONFIRM);
        self::assertResponseRedirects('/admin/backups', 303);
        self::assertEmpty($this->browser->getProfile());
        self::assertFalse($this->browser->getResponse()->headers->has('X-Debug-Token'));
        self::assertFileDoesNotExist($staged);
        $this->browser->followRedirect();
        $recoveryUrl = $this->recoveryUrl();
        $this->browser->request('GET', $recoveryUrl);
        self::assertResponseIsSuccessful();
        self::assertResponseHeaderSame('Content-Type', 'application/zip');
        self::assertSame('Original page', self::getContainer()->get(PageEditor::class)->get($page->id)->title);
    }

    public function testCancelDiscardsTheOwnedUploadWithoutAffectingRecoveryDownloads(): void
    {
        $archive = $this->export();
        $this->upload($archive);
        $this->browser->followRedirect();
        $this->browser->submitForm('Restore content', self::CONFIRM);
        self::assertResponseRedirects('/admin/backups', 303);
        $this->browser->followRedirect();
        $recoveryUrl = $this->recoveryUrl();

        [$url, $staged] = $this->upload($archive);
        $this->browser->request('GET', '/admin/backups');
        self::assertSelectorExists('main a[href="'.$url.'"]');
        $this->browser->request('GET', $url.'/discard');
        self::assertResponseStatusCodeSame(405);
        $this->browser->request('POST', $url.'/discard', ['_token' => 'invalid']);
        self::assertResponseStatusCodeSame(403);
        self::assertFileExists($staged);

        $this->browser->request('GET', $url);
        $this->browser->submitForm('Cancel review');
        self::assertResponseRedirects('/admin/backups', 303);
        self::assertFileDoesNotExist($staged);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main > .notice[role="status"]', 'Archive review cancelled.');
        self::assertSelectorNotExists('main a[href="'.$url.'"]');
        self::assertSelectorExists('main a[href="'.$recoveryUrl.'"]');
        $this->browser->request('GET', $url);
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', $recoveryUrl);
        self::assertResponseIsSuccessful();
        self::assertResponseHeaderSame('Content-Type', 'application/zip');
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));

        $recoveryPath = self::getContainer()->get(SiteBackups::class)->directory().'/'.basename($recoveryUrl).'.zip';
        self::assertTrue(unlink($recoveryPath));
        self::assertTrue(symlink($archive, $recoveryPath));
        $this->browser->request('GET', '/admin/backups');
        self::assertSelectorNotExists('main a[href="'.$recoveryUrl.'"]');
        $this->browser->request('GET', $recoveryUrl);
        self::assertResponseRedirects('/admin/backups', 303);
    }

    public function testUnavailableOwnedArchiveReturnsToUploadWithoutExposingOtherReviews(): void
    {
        $archive = $this->export();
        [$url, $staged] = $this->upload($archive);
        $this->browser->request('GET', '/admin/backups/review/'.bin2hex(random_bytes(16)));
        self::assertResponseStatusCodeSame(404);
        self::assertFileExists($staged);

        file_put_contents($staged, 'This upload no longer matches the reviewed archive.');
        $this->browser->request('GET', $url);
        self::assertResponseRedirects('/admin/backups', 303);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main > [role="alert"]', 'Upload the archive to review it again.');
        self::assertSelectorNotExists('main a[href="'.$url.'"]');
        self::assertFileDoesNotExist($staged);
    }

    private function export(): string
    {
        return $this->cleanup[] = self::getContainer()->get(SiteBackups::class)->export();
    }

    private function upload(string $archive): array
    {
        $this->browser->request('GET', '/admin/backups');
        $this->browser->submitForm('Review archive', ['restore_upload[archive]' => $archive]);
        self::assertResponseStatusCodeSame(303);
        $url = $this->browser->getResponse()->headers->get('Location');
        self::assertMatchesRegularExpression('~^/admin/backups/review/[a-f0-9]{32}$~D', $url);
        $staged = $this->cleanup[] = self::getContainer()->get(SiteBackups::class)->directory().'/review-uploads/'.basename($url).'.zip';

        return [$url, $staged];
    }

    private function recoveryUrl(): string
    {
        $url = $this->browser->getCrawler()->selectLink('Download recovery archive →')->attr('href');
        self::assertMatchesRegularExpression('~^/admin/backups/recovery/[a-f0-9]{32}$~D', $url);
        $this->cleanup[] = self::getContainer()->get(SiteBackups::class)->directory().'/'.basename($url).'.zip';

        return $url;
    }
}
