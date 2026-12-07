<?php

declare(strict_types=1);

namespace App\Tests\Comments\Functional;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Comments\Application\ManageCommentSettings;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class CommentProtectionSettingsTest extends WebTestCase
{
    private KernelBrowser $browser;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        self::getContainer()->get(CreateAdministrator::class)('admin@example.test', 'test-password-123');
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'admin@example.test', '_password' => 'test-password-123']);
        $this->browser->request('GET', '/admin/comments/settings');
    }

    public function testAdministratorsCanSaveLimitsAndHumanReadableDuplicateMinutes(): void
    {
        self::assertSelectorExists('input[name="comment_settings[cooldownSeconds]"][value="10"]');
        self::assertSelectorExists('input[name="comment_settings[duplicateWindowMinutes]"][value="10"]');
        $this->browser->submitForm('Save comment settings', [
            'comment_settings[cooldownSeconds]' => '7',
            'comment_settings[minuteLimit]' => '3',
            'comment_settings[hourlyLimit]' => '12',
            'comment_settings[ipMinuteLimit]' => '20',
            'comment_settings[ipHourlyLimit]' => '120',
            'comment_settings[duplicateWindowMinutes]' => '15',
        ]);
        self::assertResponseRedirects('/admin/comments/settings', 303);
        $settings = self::getContainer()->get(ManageCommentSettings::class)->get();
        self::assertSame([7, 3, 12, 20, 120, 900], [
            $settings->cooldownSeconds, $settings->minuteLimit, $settings->hourlyLimit,
            $settings->ipMinuteLimit, $settings->ipHourlyLimit, $settings->duplicateWindowSeconds,
        ]);
        $this->browser->followRedirect();
        self::assertSelectorExists('input[name="comment_settings[duplicateWindowMinutes]"][value="15"]');
        self::assertSelectorTextContains('.comment-settings-section', 'submission attempts');
    }

    public function testInvalidAndStaleChangesKeepAllCurrentProtectionSettings(): void
    {
        $current = self::getContainer()->get(ManageCommentSettings::class)->get();
        $this->browser->submitForm('Save comment settings', ['comment_settings[hourlyLimit]' => '1']);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorExists('.form-alert');
        self::assertEquals($current, self::getContainer()->get(ManageCommentSettings::class)->get());
        $crawler = $this->browser->request('GET', '/admin/comments/settings');
        $stale = $crawler->selectButton('Save comment settings')->form();
        self::getContainer()->get(ManageCommentSettings::class)->configure(false, $current->version, ['cooldownSeconds' => 20]);
        $this->browser->submit($stale, ['comment_settings[cooldownSeconds]' => '0']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame(20, self::getContainer()->get(ManageCommentSettings::class)->get()->cooldownSeconds);
    }
}
