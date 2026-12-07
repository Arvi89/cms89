<?php

declare(strict_types=1);

namespace App\Tests\Ai;

use Cms89\Cms\Ai\Infrastructure\Ai\ProviderAccountModels;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

final class ProviderAccountModelsTest extends KernelTestCase
{
    public function testDiscoveryUsesEachProviderAuthenticationAndCompletesAnthropicPagination(): void
    {
        $responses = [
            new MockResponse('{"data":[{"id":"gpt-4o-mini"},{"id":"gpt-image-1"},{"id":"future-model"}]}'),
            new MockResponse('{"data":[{"id":"claude-haiku-4-5","capabilities":{"structured_outputs":{"supported":false}}}],"has_more":true,"last_id":"claude-haiku-4-5"}'),
            new MockResponse('{"data":[{"id":"claude-haiku-4-5-20251001"},{"id":"claude-opus-4-6","lifecycle":"retired"}],"has_more":false}'),
            new MockResponse('{"data":[{"id":"mistral-large-4","aliases":["mistral-large-latest"]},{"id":"mistral-small-latest","capabilities":{"completion_chat":false}}]}'),
            new MockResponse('{"data":[{"id":"gpt-4.1"}]}'),
        ];
        $http = new MockHttpClient($responses);
        $models = new ProviderAccountModels($http, new ArrayAdapter(), 'test-secret');
        $keys = ['openai' => 'test-openai', 'anthropic' => 'test-anthropic', 'mistral' => 'test-mistral'];
        $all = static function () use ($models, &$keys): array {
            $accounts = [];
            foreach ($keys as $provider => $key) {
                $accounts[$provider] = $models->forKey($provider, $key);
            }

            return $accounts;
        };

        $accounts = $all();
        self::assertSame([
            'openai' => ['models' => ['gpt-4o-mini'], 'status' => 'ready'],
            'anthropic' => ['models' => ['claude-haiku-4-5-20251001'], 'status' => 'ready'],
            'mistral' => ['models' => ['mistral-large-4', 'mistral-large-latest'], 'status' => 'ready'],
        ], $accounts);
        self::assertSame('https://api.openai.com/v1/models', $responses[0]->getRequestUrl());
        self::assertSame(['Authorization: Bearer test-openai'], $responses[0]->getRequestOptions()['normalized_headers']['authorization']);
        self::assertSame('https://api.anthropic.com/v1/models?limit=1000', $responses[1]->getRequestUrl());
        self::assertSame(['x-api-key: test-anthropic'], $responses[1]->getRequestOptions()['normalized_headers']['x-api-key']);
        self::assertSame(['anthropic-version: 2023-06-01'], $responses[1]->getRequestOptions()['normalized_headers']['anthropic-version']);
        self::assertSame('https://api.anthropic.com/v1/models?limit=1000&after_id=claude-haiku-4-5', $responses[2]->getRequestUrl());
        self::assertSame('https://api.mistral.ai/v1/models', $responses[3]->getRequestUrl());
        self::assertSame(['Authorization: Bearer test-mistral'], $responses[3]->getRequestOptions()['normalized_headers']['authorization']);
        foreach (array_slice($responses, 0, 4) as $response) {
            self::assertSame('GET', $response->getRequestMethod());
        }
        self::assertSame($accounts, $all());
        self::assertSame(4, $http->getRequestsCount());

        $keys['openai'] = 'test-openai-rotated';
        self::assertSame(['gpt-4.1'], $all()['openai']['models']);
        self::assertSame(5, $http->getRequestsCount());
    }

    public function testRefreshingReplacesTheCachedListAndDoesNotKeepRevokedAccess(): void
    {
        $http = new MockHttpClient([
            new MockResponse('{"data":[{"id":"gpt-4o-mini"}]}'),
            new MockResponse('{"data":[{"id":"gpt-4.1"}]}'),
            new MockResponse('{}', ['http_code' => 403]),
            new MockResponse('{}', ['http_code' => 403]),
        ]);
        $models = new ProviderAccountModels($http, new ArrayAdapter(), 'test-secret');

        self::assertSame(['gpt-4o-mini'], $models->forKey('openai', 'test-key')['models']);
        self::assertSame(['gpt-4.1'], $models->forKey('openai', 'test-key', refresh: true)['models']);
        self::assertSame(['gpt-4.1'], $models->forKey('openai', 'test-key')['models']);
        self::assertSame(['models' => [], 'status' => 'denied'], $models->forKey('openai', 'test-key', refresh: true));
        self::assertSame(['models' => [], 'status' => 'denied'], $models->forKey('openai', 'test-key'));
        self::assertSame(4, $http->getRequestsCount());
    }

    public function testProviderFailuresProduceNoChoicesAndCanRecover(): void
    {
        $http = new MockHttpClient([
            new MockResponse('{"error":"secret diagnostic"}', ['http_code' => 401]),
            new MockResponse('{"data":null}'),
            new MockResponse('{"data":[]}'),
            new MockResponse('{"data":[]}'),
        ]);
        $models = new ProviderAccountModels($http, new ArrayAdapter(), 'test-secret');
        self::assertSame(['models' => [], 'status' => 'denied'], $models->forKey('openai', 'test-key'));
        self::assertSame(['models' => [], 'status' => 'unavailable'], $models->forKey('mistral', 'test-key'));
        self::assertSame(['models' => [], 'status' => 'unavailable'], $models->forKey('unknown', 'test-key'));
        self::assertSame(2, $http->getRequestsCount());

        // A failed lookup can recover on the next request with the same credential.
        self::assertSame(['models' => [], 'status' => 'ready'], $models->forKey('openai', 'test-key'));
        self::assertSame(['models' => [], 'status' => 'ready'], $models->forKey('mistral', 'test-key'));
    }
}
