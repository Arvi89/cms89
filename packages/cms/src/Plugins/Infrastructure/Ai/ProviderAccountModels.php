<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Infrastructure\Ai;

use Cms89\Cms\Plugins\Contracts\AiAccountModels;
use Symfony\AI\Platform\Bridge\Anthropic\ModelCatalog as AnthropicModels;
use Symfony\AI\Platform\Bridge\Mistral\ModelCatalog as MistralModels;
use Symfony\AI\Platform\Bridge\OpenAi\ModelCatalog as OpenAiModels;
use Symfony\AI\Platform\Capability;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\DependencyInjection\Attribute\AutowireInline;
use Symfony\Component\HttpClient\HttpClient;
use Symfony\Contracts\Cache\CacheInterface;
use Symfony\Contracts\Cache\ItemInterface;
use Symfony\Contracts\HttpClient\Exception\ClientExceptionInterface;
use Symfony\Contracts\HttpClient\HttpClientInterface;

#[AsAlias(AiAccountModels::class)]
final readonly class ProviderAccountModels implements AiAccountModels
{
    private const ENDPOINTS = [
        'openai' => 'https://api.openai.com/v1/models',
        'anthropic' => 'https://api.anthropic.com/v1/models',
        'mistral' => 'https://api.mistral.ai/v1/models',
    ];

    public function __construct(
        #[AutowireInline([HttpClient::class, 'create'], arguments: [['timeout' => 3, 'max_redirects' => 0]])]
        private HttpClientInterface $http,
        private CacheInterface $cache,
        #[Autowire('%kernel.secret%')] private string $appSecret,
    ) {
    }

    public function forSavedKeys(callable $readKey, ?string $refreshProvider = null): array
    {
        $accounts = [];
        foreach (self::ENDPOINTS as $provider => $url) {
            try {
                $key = $readKey($provider);
                $accounts[$provider] = null === $key || '' === $key
                    ? ['models' => [], 'status' => 'missing']
                    : ['models' => $this->available($provider, $url, $key, $provider === $refreshProvider), 'status' => 'ready'];
            } catch (ClientExceptionInterface $error) {
                $denied = in_array($error->getResponse()->getStatusCode(), [401, 403], true);
                $accounts[$provider] = ['models' => [], 'status' => $denied ? 'denied' : 'unavailable'];
            } catch (\Exception) {
                // Raw provider errors can contain credential or account details.
                $accounts[$provider] = ['models' => [], 'status' => 'unavailable'];
            }
        }

        return $accounts;
    }

    /** @return list<string> */
    private function available(string $provider, string $url, #[\SensitiveParameter] string $key, bool $refresh): array
    {
        $cacheKey = 'ai_model_ids.'.$provider.'.'.hash_hmac('sha256', $key, $this->appSecret);
        if ($refresh) {
            $this->cache->delete($cacheKey);
        }
        $ids = $this->cache->get($cacheKey, function (ItemInterface $item) use ($provider, $url, $key): array {
            $item->expiresAfter(300);

            return $this->fetchIds($provider, $url, $key);
        }, beta: 0);

        $catalog = match ($provider) {
            'openai' => new OpenAiModels(),
            'anthropic' => new AnthropicModels(),
            'mistral' => new MistralModels(),
            default => throw new \LogicException('Unknown model catalog.'),
        };
        $models = [];
        foreach ($catalog->getModels() as $id => $model) {
            if (isset($ids[$id])
                && in_array(Capability::INPUT_MESSAGES, $model['capabilities'], true)
                && in_array(Capability::OUTPUT_TEXT, $model['capabilities'], true)
                && in_array(Capability::OUTPUT_STRUCTURED, $model['capabilities'], true)) {
                $models[] = $id;
            }
        }
        natcasesort($models);

        return array_values($models);
    }

    /** @return array<string, true> */
    private function fetchIds(string $provider, string $url, #[\SensitiveParameter] string $key): array
    {
        $anthropic = 'anthropic' === $provider;
        $options = ['headers' => ['Accept' => 'application/json']];
        if ($anthropic) {
            $options['headers'] += ['x-api-key' => $key, 'anthropic-version' => '2023-06-01'];
            $options['query'] = ['limit' => 1000];
        } else {
            $options['auth_bearer'] = $key;
        }

        $deadline = microtime(true) + 5;
        $ids = $cursors = [];
        do {
            $remaining = $deadline - microtime(true);
            if ($remaining <= 0) {
                throw new \RuntimeException('Model discovery timed out.');
            }
            $page = $this->http->request('GET', $url, [...$options, 'max_duration' => $remaining])->toArray();
            if (!is_array($page['data'] ?? null) || !array_is_list($page['data'])) {
                throw new \UnexpectedValueException('Invalid model list.');
            }
            foreach ($page['data'] as $model) {
                if (!is_string($model['id'] ?? null) || '' === $model['id']) {
                    throw new \UnexpectedValueException('Invalid model ID.');
                }
                if ('retired' === ($model['lifecycle'] ?? null) || true === ($model['archived'] ?? false)
                    || false === ($model['capabilities']['structured_outputs']['supported'] ?? true)
                    || false === ($model['capabilities']['completion_chat'] ?? true)) {
                    continue;
                }
                $ids[$model['id']] = true;
                if ('mistral' === $provider && is_array($model['aliases'] ?? null)) {
                    foreach ($model['aliases'] as $alias) {
                        if (is_string($alias) && '' !== $alias) {
                            $ids[$alias] = true;
                        }
                    }
                }
            }
            $more = $anthropic && true === ($page['has_more'] ?? false);
            if ($more) {
                $cursor = $page['last_id'] ?? null;
                if (!is_string($cursor) || '' === $cursor || isset($cursors[$cursor])) {
                    throw new \UnexpectedValueException('Invalid model list cursor.');
                }
                $cursors[$cursor] = true;
                $options['query']['after_id'] = $cursor;
            }
        } while ($more);

        return $ids;
    }
}
