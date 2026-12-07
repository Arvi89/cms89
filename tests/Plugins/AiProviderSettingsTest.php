<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use App\Tests\Support\UsesIsolatedAiDatabase;
use Cms89\AiModeration\Application\ProviderCredentials;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Identity\Infrastructure\Security\SecurityUser;
use Cms89\Cms\Plugins\Contracts\AiAccountModels;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Plugins\Contracts\PluginSecrets;
use Cms89\Cms\Plugins\Infrastructure\Ai\ProviderAccountModels;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

final class AiProviderSettingsTest extends WebTestCase
{
    use UsesIsolatedAiDatabase;

    private KernelBrowser $browser;
    private MockHttpClient $http;
    private array $keys = ['openai' => 'example-openai-key', 'mistral' => 'example-mistral-large'];

    protected function setUp(): void
    {
        $this->useIsolatedAiDatabase();
        $this->browser = self::createClient();
        $this->browser->disableReboot();
        $this->createIsolatedAiSchema(self::getContainer()->get(EntityManagerInterface::class));
        $admin = new User('admin@example.test', 'unused-encoded-password', 'admin');
        self::getContainer()->get(UserRepository::class)->save($admin);
        $this->browser->loginUser(new SecurityUser($admin));

        $credentials = $this->createStub(ProviderCredentials::class);
        $credentials->method('get')->willReturnCallback(fn (string $provider): ?string => $this->keys[$provider] ?? null);
        $credentials->method('has')->willReturnCallback(fn (string $provider): bool => isset($this->keys[$provider]));
        $credentials->method('set')->willReturnCallback(function (string $provider, string $key): void {
            $this->keys[$provider] = $key;
        });
        self::getContainer()->set(ProviderCredentials::class, $credentials);
        self::getContainer()->set(PluginSecrets::class, $this->createStub(PluginSecrets::class));

        $this->http = new MockHttpClient(static function (string $method, string $url, array $options): MockResponse {
            $key = $options['normalized_headers']['authorization'][0] ?? $options['normalized_headers']['x-api-key'][0] ?? '';
            $rows = match ($key) {
                'Authorization: Bearer example-openai-key' => [['id' => 'gpt-4o-mini'], ['id' => 'gpt-image-1']],
                'Authorization: Bearer example-mistral-large' => [['id' => 'mistral-large-4', 'aliases' => ['mistral-large-latest']], ['id' => 'mistral-ocr-latest']],
                'Authorization: Bearer example-mistral-small' => [['id' => 'mistral-small-2603', 'aliases' => ['mistral-small-latest']]],
                default => null,
            };

            return null === $rows ? new MockResponse('{"message":"provider diagnostic"}', ['http_code' => 403])
                : new MockResponse(json_encode(['data' => $rows], JSON_THROW_ON_ERROR));
        });
        self::getContainer()->set(AiAccountModels::class, new ProviderAccountModels($this->http, new ArrayAdapter(), 'test-secret'));
    }

    public function testThePickerLoadsCompatibleModelsExplicitlyAndRejectsCrossProviderChoices(): void
    {
        $path = '/admin/ai/keys';
        $this->browser->request('GET', '/admin/ai');
        self::assertResponseIsSuccessful();
        $this->browser->request('GET', $path);
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('select[data-ai-model] option[value="gpt-4o-mini"][selected]');
        self::assertSelectorNotExists('select[data-ai-model] option[value="mistral-large-latest"]');
        self::assertSame(0, $this->http->getRequestsCount());

        $this->browser->request('GET', $path.'?provider=mistral&refresh=1', server: ['HTTP_ACCEPT' => 'application/json']);
        self::assertResponseIsSuccessful();
        self::assertResponseHeaderSame('Vary', 'Accept');
        self::assertSame(['models' => ['mistral-large-4', 'mistral-large-latest'], 'status' => 'ready'],
            json_decode((string) $this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR));

        $this->browser->request('GET', $path);
        self::assertSelectorExists('optgroup[label="Mistral"] option[value="mistral-large-latest"]');
        self::assertSelectorNotExists('select[data-ai-model] option[value="mistral-ocr-latest"]');
        $this->browser->submitForm('Save shared AI settings', ['ai_provider_settings[provider]' => 'mistral', 'ai_provider_settings[model]' => 'gpt-4o-mini']);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('.form-errors', 'Choose a model available to the saved API key.');
        self::assertSame('openai', $this->settings()['provider']);

        $this->browser->request('GET', $path);
        $this->browser->submitForm('Save shared AI settings', ['ai_provider_settings[provider]' => 'mistral', 'ai_provider_settings[model]' => 'mistral-large-latest']);
        self::assertResponseRedirects($path, 303);
        self::assertSame('mistral', $this->settings()['provider']);
        self::assertSame('mistral-large-latest', $this->settings()['model']);
        self::assertSame(1, $this->http->getRequestsCount(), 'Saving uses the previously requested catalogue.');
    }

    public function testReplacingTheKeyInvalidatesTheSessionCatalogueWithoutChangingTheModel(): void
    {
        $path = '/admin/ai/keys';
        $this->browser->request('GET', $path.'?provider=mistral&refresh=1');
        self::assertSelectorExists('optgroup[label="Mistral"] option[value="mistral-large-latest"]');
        $this->browser->submitForm('Save shared AI settings', ['ai_provider_settings[provider]' => 'mistral', 'ai_provider_settings[model]' => 'mistral-large-latest']);
        $this->browser->followRedirect();
        $this->browser->submitForm('Update shared key', ['form[provider]' => 'mistral', 'form[key]' => 'example-mistral-small']);
        self::assertResponseRedirects($path, 303);
        $this->browser->followRedirect();
        self::assertSelectorExists('select[data-ai-model] option[value="mistral-large-latest"][selected]');
        self::assertSelectorNotExists('select[data-ai-model] option[value="mistral-small-latest"]');
        self::assertSame(1, $this->http->getRequestsCount());
        self::assertStringNotContainsString('example-mistral-small', (string) $this->browser->getResponse()->getContent());

        $this->browser->request('GET', $path.'?provider=mistral&refresh=1');
        self::assertSelectorExists('select[data-ai-model] option[value="mistral-small-latest"]');
        self::assertSame(2, $this->http->getRequestsCount());
    }

    public function testPausingKeepsTheSavedPairEvenWhenThePickerSubmitsNoModel(): void
    {
        $path = '/admin/ai/keys';
        $this->browser->request('GET', $path);
        $this->browser->submitForm('Save shared AI settings', [
            'ai_provider_settings[provider]' => 'mistral', 'ai_provider_settings[model]' => '', 'ai_provider_settings[enabled]' => false,
        ]);
        self::assertResponseRedirects($path, 303);
        self::assertFalse($this->settings()['aiEnabled']);
        self::assertSame('openai', $this->settings()['provider']);
        self::assertSame('gpt-4o-mini', $this->settings()['model']);
        self::assertSame(0, $this->http->getRequestsCount());
    }

    private function settings(): array
    {
        return self::getContainer()->get(PluginManager::class)->settings('ai-moderation');
    }
}
