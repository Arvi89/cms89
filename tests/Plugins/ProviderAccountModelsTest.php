<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\Cms\Plugins\Infrastructure\Ai\ProviderAccountModels;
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

        $accounts = $models->forSavedKeys(static fn (string $provider): string => $keys[$provider]);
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
        self::assertSame($accounts, $models->forSavedKeys(static fn (string $provider): string => $keys[$provider]));
        self::assertSame(4, $http->getRequestsCount());

        $keys['openai'] = 'test-openai-rotated';
        $new = $models->forSavedKeys(static fn (string $provider): string => $keys[$provider]);
        self::assertSame(['gpt-4.1'], $new['openai']['models']);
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
        $readKey = static fn (string $provider): ?string => 'openai' === $provider ? 'test-key' : null;

        self::assertSame(['gpt-4o-mini'], $models->forSavedKeys($readKey)['openai']['models']);
        self::assertSame(['gpt-4.1'], $models->forSavedKeys($readKey, 'openai')['openai']['models']);
        self::assertSame(['gpt-4.1'], $models->forSavedKeys($readKey)['openai']['models']);
        self::assertSame(['models' => [], 'status' => 'denied'], $models->forSavedKeys($readKey, 'openai')['openai']);
        self::assertSame(['models' => [], 'status' => 'denied'], $models->forSavedKeys($readKey)['openai']);
        self::assertSame(4, $http->getRequestsCount());
    }

    public function testMissingKeysAndProviderFailuresProduceNoChoices(): void
    {
        $http = new MockHttpClient([
            new MockResponse('{"error":"secret diagnostic"}', ['http_code' => 401]),
            new MockResponse('{"data":null}'),
            new MockResponse('{"data":[]}'),
            new MockResponse('{"data":[]}'),
        ]);
        $models = new ProviderAccountModels($http, new ArrayAdapter(), 'test-secret');
        $readKey = static fn (string $provider): ?string => 'anthropic' === $provider ? null : 'test-key';
        self::assertSame([
            'openai' => ['models' => [], 'status' => 'denied'],
            'anthropic' => ['models' => [], 'status' => 'missing'],
            'mistral' => ['models' => [], 'status' => 'unavailable'],
        ], $models->forSavedKeys($readKey));
        self::assertSame(2, $http->getRequestsCount());

        // A failed lookup can recover on the next request with the same credential.
        $recovered = $models->forSavedKeys($readKey);
        self::assertSame(['models' => [], 'status' => 'ready'], $recovered['openai']);
        self::assertSame(['models' => [], 'status' => 'ready'], $recovered['mistral']);
    }
}
