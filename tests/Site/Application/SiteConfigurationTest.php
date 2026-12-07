<?php

declare(strict_types=1);

namespace App\Tests\Site\Application;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Application\ConfigureSite;
use Cms89\Cms\Site\Application\ResolveSiteNavigation;
use Cms89\Cms\Site\Contracts\NavigationTarget;
use Cms89\Cms\Site\Contracts\NavigationTargetProvider;
use Cms89\Cms\Site\Contracts\SettingsConflict;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Cms89\Cms\Site\Domain\SiteSettings;
use Cms89\Cms\Site\Domain\SiteSettingsRepository;
use Cms89\Cms\Site\Infrastructure\Navigation\TaggedNavigationTargets;
use Cms89\Cms\Site\Infrastructure\Persistence\DoctrineSiteSettingsRepository;
use Doctrine\ORM\EntityManager;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

#[Group('database')]
final class SiteConfigurationTest extends KernelTestCase
{
    private EntityManagerInterface $em;
    private SiteConfiguration $configuration;
    private SiteNavigation $navigation;
    private PageEditor $pages;

    protected function setUp(): void
    {
        self::bootKernel();
        $this->em = self::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($this->em);
        $this->configuration = self::getContainer()->get(SiteConfiguration::class);
        $this->navigation = self::getContainer()->get(SiteNavigation::class);
        $this->pages = self::getContainer()->get(PageEditor::class);
    }

    private function page(string $slug, bool $publish = true): string
    {
        $id = bin2hex(random_bytes(16));
        $page = $this->pages->save($id, 0, ucfirst($slug), $slug, [
            'version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Content for '.$slug]]],
            ],
        ]);
        if ($publish) {
            $this->pages->publish($id, $page->version);
        }

        return $id;
    }

    private function item(string $label = 'Read more', string $type = 'url', ?string $target = '/more', array $children = []): array
    {
        return ['id' => bin2hex(random_bytes(16)), 'type' => $type, 'target' => $target, 'label' => $label, 'children' => $children];
    }

    public function testSettingsPersistByVersionAndHomepageLinksResolveToTheCanonicalRoot(): void
    {
        self::assertSame(0, $this->configuration->get()->version);
        self::assertNull($this->navigation->homepageId());
        self::assertSame([], $this->navigation->primary());
        $home = $this->page('welcome');
        $about = $this->page('about');
        $items = [
            $this->item('Home', 'page', $home),
            $this->item('Discover', 'group', null, [
                $this->item('About our team', 'page', $about),
                $this->item('Elsewhere', 'url', 'https://example.com/about'),
            ]),
        ];
        $saved = $this->configuration->save(0, $home, $items);
        self::assertSame(1, $saved->version);
        self::assertSame($items, $saved->items);
        $this->em->clear();
        self::assertSame($saved->items, $this->configuration->get()->items);
        self::assertSame($home, $this->navigation->homepageId());
        $menu = $this->navigation->primary('/subdirectory/');
        self::assertSame('/subdirectory/', $menu[0]['url']);
        self::assertNull($menu[1]['url']);
        self::assertSame('/about', $menu[1]['children'][0]['url']);
        self::assertSame('About our team', $menu[1]['children'][0]['label']);
        self::assertSame(1, $this->configuration->save(1, $home, $items)->version);
        $next = $this->configuration->save(1, $home, [$items[0]]);
        self::assertSame(2, $next->version);
    }

    public function testDraftPagesCannotBecomeTheHomepageOrAppearInPublicMenus(): void
    {
        $draft = $this->page('unfinished', false);
        $items = [$this->item('Coming soon', 'page', $draft, [$this->item('Hidden child')])];
        $saved = $this->configuration->save(0, null, $items);
        self::assertSame([], $this->navigation->primary());
        try {
            $this->configuration->save($saved->version, $draft, $items);
            self::fail('A draft page became the homepage.');
        } catch (UserFacingError $exception) {
            self::assertStringContainsString('Publish', $exception->getMessage());
        }
        self::assertNull($this->configuration->get()->homepageId);
        $this->pages->publish($draft, $this->pages->get($draft)->version);
        self::assertSame('/unfinished', $this->navigation->primary()[0]['url']);
    }

    public function testLinksFollowPublishedSlugsAndLaterUnpublishingHidesTheEntireBranch(): void
    {
        $home = $this->page('home');
        $about = $this->page('about');
        $items = [$this->item('Home', 'page', $home), $this->item('Custom label', 'page', $about, [$this->item('Child')])];
        $saved = $this->configuration->save(0, $home, $items);
        $page = $this->pages->get($about);
        $page = $this->pages->save($about, $page->version, 'Unpublished title', 'our-team', $page->document);
        self::assertSame('/about', $this->navigation->primary()[1]['url']);
        self::assertSame('Custom label', $this->navigation->primary()[1]['label']);
        $page = $this->pages->publish($about, $page->version);
        self::assertSame('/our-team', $this->navigation->primary()[1]['url']);
        $this->pages->unpublish($about, $page->version);
        self::assertCount(1, $this->navigation->primary());
        $this->pages->unpublish($home, $this->pages->get($home)->version);
        self::assertNull($this->navigation->homepageId());
        self::assertSame([], $this->navigation->primary());
        self::assertSame($home, $this->configuration->save($saved->version, $home, $items)->homepageId);
    }

    public function testStaleExpectedVersionsCannotOverwriteTheCurrentMenu(): void
    {
        $first = $this->item('First');
        $this->configuration->save(0, null, [$first]);
        $this->expectException(SettingsConflict::class);
        $this->configuration->save(0, null, [$this->item('Stale replacement')]);
    }

    public function testRepositoryTranslatesAConcurrentFirstInsertIntoAConflict(): void
    {
        $this->configuration->save(0, null, [$this->item()]);
        $other = new EntityManager($this->em->getConnection(), $this->em->getConfiguration());
        $settings = new SiteSettings();
        $settings->replace(null, []);
        $this->expectException(SettingsConflict::class);
        (new DoctrineSiteSettingsRepository($other))->save($settings);
    }

    public function testOptimisticLockProtectsAWriterThatLoadedAnOlderVersion(): void
    {
        $saved = $this->configuration->save(0, null, [$this->item('Before')]);
        $other = new EntityManager($this->em->getConnection(), $this->em->getConfiguration());
        $repository = new DoctrineSiteSettingsRepository($other);
        $settings = $repository->get();
        self::assertNotNull($settings);
        $settings->replace(null, [$this->item('Concurrent update')]);
        $repository->save($settings);
        $this->expectException(SettingsConflict::class);
        $this->configuration->save($saved->version, null, [$this->item('Older writer')]);
    }

    public function testAnotherModuleCanSupplyTargetsWithoutChangingTheMenuModel(): void
    {
        $provider = new class implements NavigationTargetProvider {
            public function type(): string
            {
                return 'blog';
            }

            public function all(): array
            {
                return [new NavigationTarget('blog', 'journal', 'Journal', '/journal')];
            }

            public function find(string $id): ?NavigationTarget
            {
                return 'journal' === $id ? $this->all()[0] : null;
            }
        };
        $targets = new TaggedNavigationTargets([$provider]);
        $configuration = new ConfigureSite(self::getContainer()->get(SiteSettingsRepository::class), $targets);
        $saved = $configuration->save(0, null, [$this->item('Read the blog', 'blog', 'journal')]);
        self::assertSame('journal', $saved->items[0]['target']);
        $missingTargets = new TaggedNavigationTargets([]);
        $configuration = new ConfigureSite(self::getContainer()->get(SiteSettingsRepository::class), $missingTargets);
        $retained = $configuration->save($saved->version, null, $saved->items);
        self::assertSame($saved->items, $retained->items);
    }

    public function testUnsafeProviderUrlsCannotBecomePublicLinksOrTheHomepage(): void
    {
        $id = str_repeat('d', 32);
        $provider = new class($id) implements NavigationTargetProvider {
            public string $url = '/initial';

            public function __construct(private readonly string $id)
            {
            }

            public function type(): string
            {
                return 'page';
            }

            public function all(): array
            {
                return [new NavigationTarget('page', $this->id, 'Provider page', $this->url)];
            }

            public function find(string $id): ?NavigationTarget
            {
                return $this->id === $id ? $this->all()[0] : null;
            }
        };
        $targets = new TaggedNavigationTargets([$provider]);
        $repository = self::getContainer()->get(SiteSettingsRepository::class);
        $configuration = new ConfigureSite($repository, $targets);
        $navigation = new ResolveSiteNavigation($repository, $targets);
        $items = [$this->item('Provider page', 'page', $id, [$this->item('Hidden child')])];
        $saved = $configuration->save(0, $id, $items);
        self::assertSame($id, $navigation->homepageId());
        self::assertSame('/', $navigation->primary()[0]['url']);

        $provider->url = 'javascript:alert(1)';
        self::assertNull($navigation->homepageId());
        self::assertSame([], $navigation->primary());
        $saved = $configuration->save($saved->version, null, $items);
        try {
            $configuration->save($saved->version, $id, $items);
            self::fail('An unsafe provider URL became the homepage.');
        } catch (UserFacingError) {
            self::assertNull($configuration->get()->homepageId);
            self::assertSame($saved->version, $configuration->get()->version);
        }
    }

    #[DataProvider('invalidMenus')]
    public function testInvalidMenusNeverReplaceSavedSettings(array $items): void
    {
        $saved = $this->configuration->save(0, null, [$this->item('Kept')]);
        try {
            $this->configuration->save($saved->version, null, $items);
            self::fail('Invalid menu was saved.');
        } catch (UserFacingError) {
            self::assertSame($saved->items, $this->configuration->get()->items);
            self::assertSame($saved->version, $this->configuration->get()->version);
        }
    }

    public static function invalidMenus(): iterable
    {
        $item = ['id' => str_repeat('a', 32), 'type' => 'url', 'target' => '/valid', 'label' => 'Valid', 'children' => []];
        foreach (['javascript:alert(1)', 'data:text/html,unsafe', '//external.test', '/\\external.test', "https://example.com/\nunsafe", 'https://user:password@example.com'] as $target) {
            yield 'unsafe destination '.$target => [[array_replace($item, ['target' => $target])]];
        }
        yield 'missing target' => [[array_diff_key($item, ['target' => true])]];
        yield 'unknown property' => [[array_replace($item, ['unknown' => true])]];
        yield 'empty label' => [[array_replace($item, ['label' => ' '])]];
        yield 'long label' => [[array_replace($item, ['label' => str_repeat('a', 101)])]];
        yield 'duplicate item ids' => [[$item, $item]];
        yield 'unknown page' => [[array_replace($item, ['type' => 'page', 'target' => str_repeat('c', 32)])]];
        $deep = $item;
        for ($level = 0; $level < 3; ++$level) {
            $deep = array_replace($item, ['id' => str_repeat(dechex($level + 1), 32), 'children' => [$deep]]);
        }
        yield 'four levels' => [[$deep]];
        $tooMany = [];
        for ($index = 0; $index < 101; ++$index) {
            $tooMany[] = array_replace($item, ['id' => str_pad(dechex($index), 32, '0', STR_PAD_LEFT)]);
        }
        yield 'too many items' => [$tooMany];
    }
}
