<?php

declare(strict_types=1);

namespace App\Tests\Content\Functional;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Application\ManageTaxonomy;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Themes\Application\ThemeManager;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class ComposerPageTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $csrf;
    private string $pageId;
    private string $categoryId;
    private string $imageUrl;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        (self::getContainer()->get(CreateAdministrator::class))('composer@example.test', 'test-password-123');
        $category = self::getContainer()->get(ManageTaxonomy::class)->save(null, 'category', 'Guides', 'guides');
        $this->categoryId = $category->id;
        $posts = self::getContainer()->get(PostEditor::class);
        for ($number = 1; $number <= 5; ++$number) {
            $post = $posts->save(bin2hex(random_bytes(16)), 0, 'Story '.$number, 'story-'.$number, $this->document([$this->paragraph('Article body.')]), taxonomyIds: $number <= 2 ? [$category->id] : []);
            $posts->publish($post->id, $post->version);
            self::getContainer()->get(EntityManagerInterface::class)->getConnection()->update('blog_posts', ['published_at' => '2026-01-0'.$number.' 12:00:00'], ['id' => $post->id]);
        }
        self::getContainer()->get(EntityManagerInterface::class)->clear();
        $temporary = tempnam(sys_get_temp_dir(), 'composer-image-');
        if (false === $temporary) {
            throw new \RuntimeException('Could not create an image fixture.');
        }
        try {
            $image = imagecreatetruecolor(10, 10);
            imagepng($image, $temporary);
            imagedestroy($image);
            $asset = self::getContainer()->get(MediaLibrary::class)->upload($temporary, 'Composer photo.png');
            $this->imageUrl = '/media/images/'.$asset->id;
        } finally {
            unlink($temporary);
        }
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'composer@example.test', '_password' => 'test-password-123']);
        $crawler = $this->browser->request('GET', '/admin/editor/new');
        $config = json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
        $this->csrf = $config['csrf'];
        $this->pageId = $config['page']['id'];
    }

    public function testComposerDraftPreviewAndPublishedPageWorkAcrossBundledThemes(): void
    {
        $this->save($this->composition());
        $this->browser->jsonRequest('POST', '/admin/editor/preview', [
            'pageId' => $this->pageId, 'title' => 'Our neighbourhood', 'document' => $this->composition(), 'showDate' => false,
        ], ['HTTP_X_CSRF_TOKEN' => $this->csrf]);
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(2, '.composer-section');
        self::assertSelectorCount(1, '.composer-columns[data-layout="left-wide"]');
        self::assertSelectorExists('.composer-button a[href="/blog"][data-variant="primary"]');
        self::assertSelectorTextContains('.composer-link-card-title', 'Practical information');
        self::assertSelectorCount(3, '.composer-embed-placeholder');
        self::assertSelectorNotExists('.composer-embed iframe');

        $this->browser->restart();
        $this->browser->request('GET', '/neighbourhood');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', $this->imageUrl);
        self::assertResponseStatusCodeSame(404);
        $this->loginAgain();
        $this->publish();

        foreach (['evergreen', 'editorial', 'atlas', 'mosaic', 'folio'] as $theme) {
            $manager = self::getContainer()->get(ThemeManager::class);
            $manager->activate($theme, $manager->state()->version);
            $this->browser->request('GET', '/neighbourhood');
            self::assertResponseIsSuccessful();
            self::assertSelectorExists('body[data-theme="'.$theme.'"]');
            self::assertSelectorCount(2, '.composer-section');
            self::assertSelectorCount(2, '.blog-feed');
            self::assertSelectorCount(3, '.blog-card');
            self::assertSelectorCount(1, '.blog-pagination');
            self::assertSelectorExists('.composer-embed[data-provider="google-calendar"] iframe[title="Neighbourhood agenda"][loading="lazy"]');
            self::assertSelectorExists('.composer-embed[data-provider="helloasso"] iframe[allow*="payment"]');
            self::assertSelectorExists('.composer-embed[data-provider="mailchimp"] a[href="https://eepurl.com/Abc89"]');
            self::assertSelectorNotExists('.theme-preview-error');
            $this->browser->request('GET', '/neighbourhood?page=2');
            self::assertResponseIsSuccessful();
            self::assertSelectorCount(3, '.blog-card');
        }
        $this->browser->request('GET', $this->imageUrl);
        self::assertResponseIsSuccessful();
    }

    public function testOnlyThePaginatedFeedChangesOnLaterPagesAndFixedFeedsStayLatest(): void
    {
        $this->save($this->composition());
        $this->publish();
        $crawler = $this->browser->request('GET', '/neighbourhood?page=2');
        self::assertResponseIsSuccessful();
        $feeds = $crawler->filter('.blog-feed');
        self::assertSame('2', $feeds->eq(0)->attr('data-page'));
        self::assertSame(['Story 3', 'Story 2'], $feeds->eq(0)->filter('.blog-card h2')->each(static fn ($node) => $node->text()));
        self::assertSame('1', $feeds->eq(1)->attr('data-page'));
        self::assertSame(['Story 2'], $feeds->eq(1)->filter('.blog-card h2')->each(static fn ($node) => $node->text()));
        self::assertSelectorExists('.blog-pagination a[rel="next"][href="/neighbourhood?page=3"]');
        $this->browser->request('GET', '/neighbourhood?page=4');
        self::assertResponseStatusCodeSame(404);
    }

    public function testNestedPaginationConflictsAndUnsafeLinksAreRejectedBeforeSaving(): void
    {
        $document = $this->composition();
        $document['content'][1]['content'][1]['content'][1]['content'][0]['attrs']['settings']['showPagination'] = true;
        $this->save($document, 422);
        $this->browser->request('GET', '/admin/editor/api/pages/'.$this->pageId);
        self::assertResponseStatusCodeSame(404);

        $document = $this->composition();
        $document['content'][0]['content'][1]['attrs']['href'] = 'javascript:alert(1)';
        $this->save($document, 422);

        $document = $this->composition();
        $document['content'][1]['content'][2]['attrs']['url'] = 'https://calendar.google.com.evil.test/calendar/embed?src=one';
        $this->save($document, 422);
    }

    private function loginAgain(): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'composer@example.test', '_password' => 'test-password-123']);
        $crawler = $this->browser->request('GET', '/admin/editor/pages/'.$this->pageId);
        $config = json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
        $this->csrf = $config['csrf'];
    }

    private function save(array $document, int $status = 200): void
    {
        $this->browser->jsonRequest('PUT', '/admin/editor/api/pages/'.$this->pageId, [
            'version' => 0, 'title' => 'Our neighbourhood', 'slug' => 'neighbourhood', 'document' => $document, 'showDate' => false,
        ], ['HTTP_X_CSRF_TOKEN' => $this->csrf]);
        self::assertResponseStatusCodeSame($status);
    }

    private function publish(): void
    {
        $this->browser->request('GET', '/admin/editor/api/pages/'.$this->pageId);
        self::assertResponseIsSuccessful();
        $saved = json_decode($this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
        $this->browser->jsonRequest('POST', '/admin/editor/api/pages/'.$this->pageId.'/publish', [
            'version' => $saved['version'],
        ], ['HTTP_X_CSRF_TOKEN' => $this->csrf]);
        self::assertResponseIsSuccessful();
    }

    private function composition(): array
    {
        return $this->document([
            ['type' => 'section', 'attrs' => ['tone' => 'accent', 'width' => 'wide', 'spacing' => 'spacious'], 'content' => [
                $this->heading('Welcome to the neighbourhood'),
                ['type' => 'button', 'attrs' => ['label' => 'Read the news', 'href' => '/blog']],
            ]],
            ['type' => 'section', 'attrs' => ['width' => 'wide'], 'content' => [
                $this->feed(['pageSize' => 2]),
                ['type' => 'columns', 'attrs' => ['layout' => 'left-wide'], 'content' => [
                    ['type' => 'column', 'content' => [
                        ['type' => 'image', 'attrs' => ['src' => $this->imageUrl, 'alt' => 'Our neighbourhood']],
                        ['type' => 'linkCard', 'attrs' => ['title' => 'Practical information', 'description' => 'Useful contacts and resources.', 'href' => '/blog']],
                    ]],
                    ['type' => 'column', 'content' => [
                        $this->feed(['pageSize' => 1, 'showPagination' => false, 'categoryId' => $this->categoryId, 'cardLayout' => 'equal']),
                    ]],
                ]],
                ['type' => 'embed', 'attrs' => ['url' => 'https://calendar.google.com/calendar/embed?src=neighbours%40example.test', 'title' => 'Neighbourhood agenda']],
                ['type' => 'embed', 'attrs' => ['url' => 'https://www.helloasso.com/associations/our-neighbours/adhesions/membership-2026', 'title' => 'Join our association']],
                ['type' => 'embed', 'attrs' => ['url' => 'https://eepurl.com/Abc89', 'title' => 'Newsletter']],
            ]],
        ]);
    }

    private function document(array $content): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => $content];
    }

    private function paragraph(string $text): array
    {
        return ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]];
    }

    private function heading(string $text): array
    {
        return ['type' => 'heading', 'attrs' => ['level' => 2], 'content' => [['type' => 'text', 'text' => $text]]];
    }

    private function feed(array $settings): array
    {
        return ['type' => 'dynamicBlock', 'attrs' => ['name' => 'blog.posts', 'settings' => $settings]];
    }
}
