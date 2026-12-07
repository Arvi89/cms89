<?php

declare(strict_types=1);

namespace App\Tests\Content\Application;

use Cms89\Cms\Content\Application\Editing\ContentPageEditor;
use Cms89\Cms\Content\Application\PageQueries;
use Cms89\Cms\Content\Contracts\DocumentFormat;
use Cms89\Cms\Content\Contracts\PageSidebarPolicy;
use Cms89\Cms\Content\Contracts\SidebarPreference;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageRepository;
use Cms89\Cms\Content\Domain\PageStatus;
use Cms89\Cms\Content\Infrastructure\History\PageRevisionSource;
use Cms89\Cms\History\Application\RevisionComparison;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final class PageSidebarMetadataTest extends KernelTestCase
{
    public function testSidebarChoiceFollowsDraftPublicationAndMissingFieldsPreserveIt(): void
    {
        [$repository, $editor] = $this->editor();
        $choice = $this->variation();
        $page = $editor->save(str_repeat('a', 32), 0, 'Guide', 'guide', $this->document(), sidebar: $choice);
        self::assertSame($choice, $page->sidebar);
        $page = $editor->publish($page->id, $page->version);
        self::assertFalse($page->hasUnpublishedChanges);
        $none = ['mode' => 'none', 'theme' => 'evergreen', 'area' => 'mainSidebar'];
        $page = $editor->save($page->id, $page->version, 'Guide', 'guide', $this->document(), sidebar: $none);
        self::assertTrue($page->hasUnpublishedChanges);
        self::assertSame($choice, (new PageQueries($repository))->publishedById($page->id)->sidebar);
        $page = $editor->save($page->id, $page->version, 'A changed guide', 'guide', $this->document());
        self::assertSame($none, $page->sidebar);
        $page = $editor->publish($page->id, $page->version);
        self::assertSame($none, (new PageQueries($repository))->publishedBySlug('guide')->sidebar);
        self::assertSame($none, $repository->find($page->id)->draftSnapshot()->sidebar);
        $page = $editor->save($page->id, $page->version, $page->title, $page->slug, $page->document, sidebar: []);
        self::assertSame([], $page->sidebar);
        $editor->unpublish($page->id, $page->version);
        self::assertSame([], $repository->find($page->id)->getPublishedSidebar());
    }

    public function testAnUnchangedUnavailableChoiceDoesNotBlockOtherEditsButNewChoicesAreValidated(): void
    {
        [$repository, $editor, $policy] = $this->editor();
        $choice = $this->variation();
        $page = $editor->save(str_repeat('a', 32), 0, 'Guide', 'guide', $this->document(), sidebar: $choice);
        $policy->allow = false;
        $page = $editor->save($page->id, $page->version, 'Edited safely', 'guide', $page->document, sidebar: $choice);
        self::assertSame(1, $policy->calls);
        self::assertSame($choice, $page->sidebar);
        try {
            $editor->save($page->id, $page->version, 'Rejected title', 'guide', $page->document, sidebar: [...$choice, 'variationId' => str_repeat('d', 32)]);
            self::fail('A changed unavailable variation must be rejected.');
        } catch (UserFacingError) {
            self::assertSame('Edited safely', $repository->find($page->id)->getTitle());
            self::assertSame($choice, $repository->find($page->id)->getSidebar());
        }
    }

    public function testLegacyRevisionWithoutSidebarKeepsTheCurrentChoice(): void
    {
        [, $editor] = $this->editor();
        $page = $editor->save(str_repeat('a', 32), 0, 'Guide', 'guide', $this->document(), sidebar: $this->variation());
        $source = new PageRevisionSource($editor, self::getContainer()->get(UrlGeneratorInterface::class));
        $restored = $source->restore($page->id, $page->version, [
            'title' => 'Historical title', 'slug' => 'guide', 'document' => $this->document(),
        ]);
        self::assertSame($this->variation(), $restored->snapshot['sidebar']);
        self::assertSame('Historical title', $restored->title);
    }

    public function testLegacyRevisionComparisonTreatsMissingSidebarAsTheThemeDefault(): void
    {
        self::bootKernel();
        $comparison = new RevisionComparison(self::getContainer()->get(DocumentFormat::class));
        $before = ['title' => 'Guide', 'slug' => 'guide', 'document' => $this->document()];
        $rows = array_column($comparison->compare($before, [...$before, 'sidebar' => []]), null, 'label');
        self::assertSame('Site default', $rows['Page sidebar']['before']);
        self::assertFalse($rows['Page sidebar']['changed']);
    }

    public function testPreferenceNormalizationHasAStablePortableShape(): void
    {
        self::assertSame([], SidebarPreference::normalize([]));
        self::assertSame([], SidebarPreference::normalize(['mode' => 'default']));
        self::assertSame($this->variation(), SidebarPreference::normalize(array_reverse($this->variation(), true)));
        self::assertSame(['mode' => 'none', 'theme' => 'evergreen', 'area' => 'mainSidebar'], SidebarPreference::normalize([
            'area' => 'mainSidebar', 'theme' => 'evergreen', 'mode' => 'none',
        ]));
    }

    public function testRegionPreferencesNormalizeIndependentlyAndKeepLegacyChoicesPortable(): void
    {
        $right = [...$this->variation(), 'area' => 'rightSidebar'];
        $left = ['mode' => 'none', 'theme' => 'evergreen', 'area' => 'leftSidebar'];
        $expected = ['areas' => ['leftSidebar' => $left, 'rightSidebar' => $right]];
        self::assertSame($expected, SidebarPreference::normalize(['areas' => ['rightSidebar' => $right, 'leftSidebar' => $left]]));
        self::assertSame(['mainSidebar' => $this->variation()], SidebarPreference::areas($this->variation()));
        self::assertSame([], SidebarPreference::normalize(['areas' => ['leftSidebar' => [], 'rightSidebar' => ['mode' => 'default']]]));

        [$repository, $editor] = $this->editor();
        $page = $editor->save(str_repeat('a', 32), 0, 'Guide', 'guide', $this->document(), sidebar: $expected);
        $page = $editor->publish($page->id, $page->version);
        $onlyRight = ['areas' => ['rightSidebar' => $right]];
        $page = $editor->save($page->id, $page->version, $page->title, $page->slug, $page->document, sidebar: $onlyRight);
        self::assertSame($onlyRight, $page->sidebar);
        self::assertSame($expected, (new PageQueries($repository))->publishedById($page->id)->sidebar);
        $page = $editor->publish($page->id, $page->version);
        self::assertSame($onlyRight, (new PageQueries($repository))->publishedById($page->id)->sidebar);
    }

    public function testRecoveryDropsOnlyUnavailableRegionsAndComparisonIgnoresLegacyEncoding(): void
    {
        self::bootKernel();
        $comparison = new RevisionComparison(self::getContainer()->get(DocumentFormat::class));
        $snapshot = ['title' => 'Guide', 'slug' => 'guide', 'document' => $this->document(), 'sidebar' => $this->variation()];
        $rows = array_column($comparison->compare($snapshot, [...$snapshot, 'sidebar' => ['areas' => ['mainSidebar' => $this->variation()]]]), null, 'label');
        self::assertFalse($rows['Page sidebar']['changed']);

        [, $editor] = $this->editor();
        $page = $editor->save(str_repeat('a', 32), 0, 'Guide', 'guide', $this->document());
        $left = ['mode' => 'none', 'theme' => 'evergreen', 'area' => 'leftSidebar'];
        $right = [...$this->variation(), 'area' => 'rightSidebar'];
        $policy = new class implements PageSidebarPolicy {
            public function validate(array $choice, ?string $pageId = null, ?string $routeKey = null, array $previous = []): array
            {
                if ('leftSidebar' !== $choice['area']) {
                    throw new UserFacingError('That region is no longer available.');
                }

                return $choice;
            }
        };
        $source = new PageRevisionSource($editor, self::getContainer()->get(UrlGeneratorInterface::class), $policy);
        $restored = $source->restore($page->id, $page->version, [...$snapshot, 'sidebar' => ['areas' => ['leftSidebar' => $left, 'rightSidebar' => $right]]]);
        self::assertSame(['areas' => ['leftSidebar' => $left]], $restored->snapshot['sidebar']);
    }

    #[DataProvider('invalidPreferences')]
    public function testMalformedPreferencesAreRejected(array $choice): void
    {
        $this->expectException(UserFacingError::class);
        SidebarPreference::normalize($choice);
    }

    public static function invalidPreferences(): iterable
    {
        yield 'missing type' => [['theme' => 'evergreen']];
        yield 'unknown mode' => [['mode' => 'hidden']];
        yield 'unknown key' => [['mode' => 'none', 'theme' => 'evergreen', 'area' => 'mainSidebar', 'unexpected' => true]];
        yield 'invalid theme' => [['mode' => 'none', 'theme' => '../evergreen', 'area' => 'mainSidebar']];
        yield 'invalid area' => [['mode' => 'none', 'theme' => 'evergreen', 'area' => 'main-sidebar']];
        yield 'invalid variation' => [['mode' => 'variation', 'theme' => 'evergreen', 'area' => 'mainSidebar', 'variationId' => 'not-a-uuid']];
        yield 'missing variation' => [['mode' => 'variation', 'theme' => 'evergreen', 'area' => 'mainSidebar']];
        yield 'default extra fields' => [['mode' => 'default', 'theme' => 'evergreen']];
        yield 'regions must be a map' => [['areas' => [['mode' => 'default']]]];
        yield 'region must contain a preference' => [['areas' => ['leftSidebar' => 'none']]];
        yield 'region key must match choice area' => [['areas' => ['leftSidebar' => ['mode' => 'none', 'theme' => 'evergreen', 'area' => 'rightSidebar']]]];
        yield 'nested regions are rejected' => [['areas' => ['leftSidebar' => ['areas' => []]]]];
        yield 'region envelope rejects extra metadata' => [['areas' => [], 'mode' => 'none']];
        $areas = [];
        for ($i = 0; $i < 9; ++$i) {
            $area = 'sidebar'.$i;
            $areas[$area] = ['mode' => 'none', 'theme' => 'evergreen', 'area' => $area];
        }
        yield 'region preference bound' => [['areas' => $areas]];
    }

    private function editor(): array
    {
        self::bootKernel();
        $repository = new class implements PageRepository {
            private array $items = [];

            public function find(string $id): ?Page
            {
                return $this->items[$id] ?? null;
            }

            public function findByRouteKey(string $key): ?Page
            {
                return null;
            }

            public function findBySlug(string $slug): ?Page
            {
                foreach ($this->items as $page) {
                    if ($page->getSlug() === $slug) {
                        return $page;
                    }
                }

                return null;
            }

            public function findPublishedBySlug(string $slug): ?Page
            {
                foreach ($this->items as $page) {
                    if ($page->getPublishedSlug() === $slug && PageStatus::Published === $page->getStatus()) {
                        return $page;
                    }
                }

                return null;
            }

            public function all(): array
            {
                return array_values($this->items);
            }

            public function published(): array
            {
                return array_values(array_filter($this->items, static fn (Page $page): bool => PageStatus::Published === $page->getStatus()));
            }

            public function save(Page $page): void
            {
                $this->items[$page->getId()] = $page;
            }

            public function remove(Page $page): void
            {
                unset($this->items[$page->getId()]);
            }
        };
        $policy = new class implements PageSidebarPolicy {
            public int $calls = 0;
            public bool $allow = true;

            public function validate(array $choice, ?string $pageId = null, ?string $routeKey = null, array $previous = []): array
            {
                ++$this->calls;
                if (!$this->allow && [] !== $choice) {
                    throw new UserFacingError('Unavailable choice.');
                }

                return $choice;
            }
        };

        return [$repository, new ContentPageEditor($repository, self::getContainer()->get(DocumentFormat::class), $policy), $policy];
    }

    private function document(): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A useful guide.']]]]];
    }

    private function variation(): array
    {
        return ['mode' => 'variation', 'theme' => 'evergreen', 'area' => 'mainSidebar', 'variationId' => str_repeat('c', 32)];
    }
}
