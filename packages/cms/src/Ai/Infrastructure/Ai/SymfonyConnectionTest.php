<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Infrastructure\Ai;

use Cms89\Cms\Ai\Application\ConnectionTest;
use Symfony\AI\Platform\Bridge\Anthropic\Factory as Anthropic;
use Symfony\AI\Platform\Bridge\Mistral\Factory as Mistral;
use Symfony\AI\Platform\Bridge\OpenAi\Factory as OpenAi;
use Symfony\AI\Platform\Message\Message;
use Symfony\AI\Platform\Message\MessageBag;
use Symfony\AI\Platform\PlatformOptions;
use Symfony\AI\Platform\StructuredOutput\PlatformSubscriber;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireInline;
use Symfony\Component\EventDispatcher\EventDispatcher;
use Symfony\Component\HttpClient\HttpClient;
use Symfony\Contracts\HttpClient\HttpClientInterface;

#[AsAlias(ConnectionTest::class)]
final readonly class SymfonyConnectionTest implements ConnectionTest
{
    public function __construct(
        #[AutowireInline([HttpClient::class, 'create'], arguments: [['timeout' => 15, 'max_duration' => 45, 'max_redirects' => 0]])]
        private HttpClientInterface $http,
    ) {
    }

    public function run(string $provider, string $model, #[\SensitiveParameter] string $key): void
    {
        $events = new EventDispatcher();
        $events->addSubscriber(new PlatformSubscriber());
        $platform = match ($provider) {
            'openai' => OpenAi::createPlatform($key, $this->http, eventDispatcher: $events),
            'anthropic' => Anthropic::createPlatform($key, $this->http, eventDispatcher: $events, cacheRetention: 'none'),
            'mistral' => Mistral::createPlatform($key, $this->http, eventDispatcher: $events),
            default => throw new \RuntimeException('Unknown provider.'),
        };
        // Reasoning models spend part of the budget before answering, so leave room.
        $options = ['response_format' => ConnectionReply::class, PlatformOptions::MAX_OUTPUT_TOKENS => 1024];
        if ('openai' === $provider) {
            $options['store'] = false;
        }
        try {
            // asObject() fails unless the answer matches the requested structure.
            $platform->invoke($model, new MessageBag(
                Message::forSystem('You check that a connection works. Answer with connected set to true.'),
                Message::ofUser('Is this connection working?'),
            ), $options)->asObject(ConnectionReply::class);
        } catch (\Throwable) {
            // Provider error bodies can contain credential or account details.
            throw new \RuntimeException('The provider did not return a valid answer.');
        }
    }
}
