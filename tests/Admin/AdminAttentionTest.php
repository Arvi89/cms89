<?php

declare(strict_types=1);

namespace App\Tests\Admin;

use Cms89\Cms\Admin\Contracts\AttentionItem;
use Cms89\Cms\Admin\Contracts\AttentionProvider;
use Cms89\Cms\Admin\UI\Twig\AdminAttention;
use PHPUnit\Framework\Attributes\DataProvider;
use Psr\Log\LoggerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Routing\Exception\RouteNotFoundException;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Core\Authorization\AuthorizationCheckerInterface;

final class AdminAttentionTest extends KernelTestCase
{
    public function testOnlyAdministratorsCanInvokeProvidersEvenWhenARequestHasCachedCounts(): void
    {
        $allowed = false;
        $security = $this->createStub(AuthorizationCheckerInterface::class);
        $security->method('isGranted')->willReturnCallback(static function (mixed $role) use (&$allowed): bool {
            self::assertSame('ROLE_ADMIN', $role);

            return $allowed;
        });
        $provider = $this->createMock(AttentionProvider::class);
        $provider->expects(self::once())->method('items')->willReturn([
            new AttentionItem('comments.pending', 'Comments awaiting approval', 2, 'admin_comments'),
        ]);
        $urls = $this->createStub(UrlGeneratorInterface::class);
        $urls->method('generate')->willReturn('/admin/comments');
        $requests = new RequestStack();
        $requests->push(Request::create('/admin'));
        $attention = new AdminAttention([$provider], $security, $urls, $requests, $this->createStub(LoggerInterface::class));

        self::assertSame([], $attention->view()['items']);
        $allowed = true;
        self::assertSame(2, $attention->view()['items'][0]['count']);
        $allowed = false;
        self::assertSame([], $attention->view()['items'], 'A cached administrator result must not bypass authorization.');
    }

    public function testQueuesAggregateNavigationCountsAndParametersOncePerMainRequest(): void
    {
        $calls = 0;
        $provider = $this->createStub(AttentionProvider::class);
        $provider->method('items')->willReturnCallback(static function () use (&$calls): array {
            ++$calls;

            return [
                new AttentionItem('sample.flagged', 'Flagged comments', 3, 'admin_reviews', ['filter' => 'flagged'], 'Choose a status.', 'admin_sample', 'sample-plugin'),
                new AttentionItem('sample.failed', 'Failed checks', 2, 'admin_reviews', ['filter' => 'failed', 'page' => 1], 'Retry a failed check.', 'admin_sample', 'sample-plugin'),
                new AttentionItem('sample.empty', 'Empty queue', 0, 'admin_empty'),
            ];
        });
        $generated = [];
        $urls = $this->createStub(UrlGeneratorInterface::class);
        $urls->method('generate')->willReturnCallback(static function (string $route, array $parameters) use (&$generated): string {
            $generated[] = [$route, $parameters];

            return '/admin/reviews?'.http_build_query($parameters);
        });
        $requests = new RequestStack();
        $requests->push(Request::create('/admin'));
        $attention = new AdminAttention([$provider], $this->admin(), $urls, $requests, $this->createStub(LoggerInterface::class));

        $view = $attention->view();
        self::assertSame(2, $view['queues'], 'Queues must not be represented as a total of unique comments.');
        self::assertSame(['admin_sample' => 5], $view['navigation']);
        self::assertCount(2, $view['plugins']['sample-plugin']);
        self::assertSame('/admin/reviews?filter=flagged', $view['items'][0]['url']);
        self::assertSame('/admin/reviews?filter=failed&page=1', $view['items'][1]['url']);
        self::assertSame([['admin_reviews', ['filter' => 'flagged']], ['admin_reviews', ['filter' => 'failed', 'page' => 1]]], $generated);
        self::assertSame($view, $attention->view());
        $requests->push(Request::create('/fragment'));
        self::assertSame($view, $attention->view());
        self::assertSame(1, $calls);
        $requests->pop();
        $requests->pop();
        $requests->push(Request::create('/admin/pages'));
        self::assertSame($view, $attention->view());
        self::assertSame(2, $calls, 'A later request must refresh the counts.');

        $requests->pop();
        $secondPage = Request::create('/admin/reviews?filter=failed&page=2');
        $secondPage->attributes->set('_route', 'admin_reviews');
        $requests->push($secondPage);
        $queues = $attention->view()['items'];
        self::assertSame(0, $queues[0]['routeMatch']);
        self::assertGreaterThan(0, $queues[1]['routeMatch'], 'A queue remains selected when its results are paginated.');
    }

    #[DataProvider('providerFailures')]
    public function testBrokenProvidersDoNotHideHealthyQueuesOrExposeDiagnostics(string $failure): void
    {
        $broken = $this->createStub(AttentionProvider::class);
        $broken->method('items')->willReturnCallback(static function () use ($failure): array {
            if ('exception' === $failure) {
                throw new \RuntimeException('Private provider diagnostic: secret-api-key');
            }

            return [
                new AttentionItem('broken.partial', 'Partial queue', 4, 'admin_partial'),
                new AttentionItem('broken.missing-route', 'Missing route', 2, 'missing_route'),
            ];
        });
        $healthy = $this->createStub(AttentionProvider::class);
        $healthy->method('items')->willReturn([new AttentionItem('healthy.unread', 'Unread messages', 1, 'admin_inbox')]);
        $urls = $this->createStub(UrlGeneratorInterface::class);
        $urls->method('generate')->willReturnCallback(static function (string $route): string {
            if ('missing_route' === $route) {
                throw new RouteNotFoundException('Private route diagnostic: secret-api-key');
            }

            return '/'.$route;
        });
        $logger = $this->createMock(LoggerInterface::class);
        $logger->expects(self::once())->method('warning')->with(
            'An administration review count could not be loaded.',
            self::callback(static fn (array $context): bool => ['provider'] === array_keys($context)),
        );
        $attention = new AdminAttention([$broken, $healthy], $this->admin(), $urls, new RequestStack(), $logger);

        $view = $attention->view();
        self::assertSame(1, $view['unavailable']);
        self::assertSame(1, $view['queues']);
        self::assertSame(['healthy.unread'], array_column($view['items'], 'id'));
        self::assertSame(['admin_inbox' => 1], $view['navigation']);
        self::assertStringNotContainsString('secret-api-key', json_encode($view, JSON_THROW_ON_ERROR));
    }

    public function testDuplicateQueueIdsCannotInflateNavigationOrQueueCounts(): void
    {
        $duplicate = $this->createStub(AttentionProvider::class);
        $duplicate->method('items')->willReturn([
            new AttentionItem('duplicate.queue', 'One queue', 3, 'admin_queue'),
            new AttentionItem('duplicate.queue', 'Same queue again', 3, 'admin_queue'),
        ]);
        $healthy = $this->createStub(AttentionProvider::class);
        $healthy->method('items')->willReturn([new AttentionItem('healthy.queue', 'Healthy queue', 1, 'admin_healthy')]);
        $urls = $this->createStub(UrlGeneratorInterface::class);
        $urls->method('generate')->willReturnCallback(static fn (string $route): string => '/'.$route);
        $attention = new AdminAttention([$duplicate, $healthy], $this->admin(), $urls, new RequestStack(), $this->createStub(LoggerInterface::class));

        $view = $attention->view();
        self::assertSame(1, $view['unavailable']);
        self::assertSame(1, $view['queues']);
        self::assertSame(['healthy.queue'], array_column($view['items'], 'id'));
        self::assertSame(['admin_healthy' => 1], $view['navigation']);
    }

    public static function providerFailures(): iterable
    {
        yield 'provider throws' => ['exception'];
        yield 'route generation fails midway through provider batch' => ['route'];
    }

    private function admin(): AuthorizationCheckerInterface
    {
        $security = $this->createStub(AuthorizationCheckerInterface::class);
        $security->method('isGranted')->willReturn(true);

        return $security;
    }
}
