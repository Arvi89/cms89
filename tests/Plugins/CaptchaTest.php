<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\Captcha\Application\CaptchaSecret;
use Cms89\Captcha\Application\VerifyTurnstile;
use Cms89\Captcha\CaptchaPlugin;
use Cms89\Captcha\UI\Form\CommentCaptcha;
use Cms89\Captcha\UI\Form\TurnstileType;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Validator\ValidatorExtension;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\Forms;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;
use Symfony\Component\Validator\Validation;

final class CaptchaTest extends KernelTestCase
{
    private const SITE = 'valid-public-widget-key';
    private const SECRET = 'private-test-secret-123456';

    private function secret(?string $value = self::SECRET): CaptchaSecret
    {
        $secret = $this->createStub(CaptchaSecret::class);
        $secret->method('get')->willReturn($value);

        return $secret;
    }

    private function settings(array $replace = []): array
    {
        return array_replace(['siteKey' => self::SITE, 'hostnames' => ['example.test'], 'secretConfigured' => true], $replace);
    }

    private function form(CommentCaptcha $extension): FormInterface
    {
        $factory = Forms::createFormFactoryBuilder()->addType(new TurnstileType())
            ->addExtension(new ValidatorExtension(Validation::createValidator()))->getFormFactory();
        $builder = $factory->createNamedBuilder('comment', FormType::class)->add('body', TextareaType::class);
        $extension->buildForm($builder);

        return $builder->getForm();
    }

    private function extension(MockHttpClient $http, bool $enabled = true, array $settings = [], ?CaptchaSecret $secret = null): CommentCaptcha
    {
        $plugins = $this->createStub(PluginManager::class);
        $plugins->method('isEnabled')->willReturn($enabled);
        $plugins->method('settings')->willReturn($this->settings($settings));
        $secret ??= $this->secret();

        return new CommentCaptcha($plugins, new CaptchaPlugin($secret, 'test'), $secret, new VerifyTurnstile($http, 'test'));
    }

    public function testSettingsNormalizeHostnamesAndActivationRequiresAReadableSecret(): void
    {
        $definition = new CaptchaPlugin($this->secret(), 'test');
        $settings = $definition->normalizeSettings($this->settings(['hostnames' => ['EXAMPLE.test.', 'example.test', '127.0.0.1']]));
        self::assertSame(['example.test', '127.0.0.1'], $settings['hostnames']);
        self::assertNull($definition->enableProblem($settings));
        self::assertNotNull($definition->enableProblem($this->settings(['secretConfigured' => false])));
        self::assertNotNull((new CaptchaPlugin($this->secret(null), 'test'))->enableProblem($settings));
        $unreadable = $this->createStub(CaptchaSecret::class);
        $unreadable->method('get')->willThrowException(new \RuntimeException('Storage unavailable'));
        self::assertStringContainsString('unavailable', (new CaptchaPlugin($unreadable, 'test'))->enableProblem($settings));
        foreach (['https://example.test', '*.example.test', 'example.test:443', 'host/path', ''] as $hostname) {
            try {
                $definition->normalizeSettings($this->settings(['hostnames' => [$hostname]]));
                self::fail('Invalid hostnames must be rejected.');
            } catch (UserFacingError) {
            }
        }
    }

    public function testOlderSettingsReceiveASecretRevisionAndInvalidCountersAreRejected(): void
    {
        $definition = new CaptchaPlugin($this->secret(), 'test');
        self::assertSame(0, $definition->normalizeSettings($this->settings())['secretVersion']);
        self::assertSame(3, $definition->normalizeSettings($this->settings(['secretVersion' => 3]))['secretVersion']);
        foreach ([-1, '1', 1.5, true] as $invalid) {
            try {
                $definition->normalizeSettings($this->settings(['secretVersion' => $invalid]));
                self::fail('Secret revision must be a nonnegative integer.');
            } catch (UserFacingError) {
            }
        }
    }

    public function testPromotedTestKeySettingsRemainReadableButCannotEnableInProduction(): void
    {
        $definition = new CaptchaPlugin($this->secret(CaptchaPlugin::TEST_SECRETS[0]), 'prod');
        $settings = $definition->normalizeSettings($this->settings(['siteKey' => CaptchaPlugin::TEST_SITE_KEYS[0]]));
        self::assertSame(CaptchaPlugin::TEST_SITE_KEYS[0], $settings['siteKey']);
        self::assertStringContainsString('local development', $definition->enableProblem($settings));
    }

    public function testVerificationSendsOnlyTokenAndSecretAndChecksHostnameAndAction(): void
    {
        $http = new MockHttpClient(function (string $method, string $url, array $options): MockResponse {
            self::assertSame('POST', $method);
            self::assertSame('https://challenges.cloudflare.com/turnstile/v0/siteverify', $url);
            parse_str($options['body'], $body);
            self::assertSame(['secret' => self::SECRET, 'response' => 'valid-token'], $body);

            return new MockResponse(json_encode(['success' => true, 'hostname' => 'EXAMPLE.TEST', 'action' => 'blog_comment']));
        });
        (new VerifyTurnstile($http, 'test'))->verify('valid-token', self::SITE, ['example.test'], self::SECRET);
        self::assertSame(1, $http->getRequestsCount());
    }

    public function testInvalidAndExpiredTokensCannotSaveACommentAndKeepItsText(): void
    {
        $http = new MockHttpClient(new MockResponse('{"success":false,"error-codes":["timeout-or-duplicate"]}'));
        $extension = $this->extension($http);
        $form = $this->form($extension);
        $form->submit(['body' => 'Keep my carefully written comment.', 'captcha' => 'spent-token']);
        self::assertTrue($form->isValid());
        $extension->validate($form);
        self::assertFalse($form->isValid());
        self::assertSame('Keep my carefully written comment.', $form->get('body')->getData());
        self::assertStringContainsString('failed or expired', (string) $form->getErrors(true));
        self::assertSame('', $form->createView()->children['captcha']->vars['value'], 'A re-render never reuses a spent token.');
    }

    public function testDisabledPluginDoesNotCreateAWidgetOrMakeProviderRequests(): void
    {
        $http = new MockHttpClient();
        $extension = $this->extension($http, false);
        $form = $this->form($extension);
        self::assertFalse($form->has('captcha'));
        $form->submit(['body' => 'Normal comment', 'captcha' => 'token-from-before-disable']);
        $extension->validate($form);
        self::assertTrue($form->isValid());
        self::assertSame(0, $http->getRequestsCount());
    }

    public function testEnabledPluginWithMissingSecretFailsClosedWithoutCallingTheProvider(): void
    {
        $http = new MockHttpClient();
        $extension = $this->extension($http, secret: $this->secret(null));
        $form = $this->form($extension);
        self::assertTrue($form->createView()->children['captcha']->vars['captcha_unavailable']);
        $form->submit(['body' => 'Still here', 'captcha' => 'token']);
        $extension->validate($form);
        self::assertFalse($form->isValid());
        self::assertSame('Still here', $form->get('body')->getData());
        self::assertStringContainsString('temporarily unavailable', (string) $form->getErrors(true));
        self::assertSame(0, $http->getRequestsCount());
    }

    public function testMissingAndOversizedTokensAreRejectedBeforeAnyProviderRequest(): void
    {
        $http = new MockHttpClient();
        $verify = new VerifyTurnstile($http, 'test');
        foreach (['', str_repeat('x', 2049)] as $token) {
            try {
                $verify->verify($token, self::SITE, ['example.test'], self::SECRET);
                self::fail('An empty or oversized token must be rejected.');
            } catch (UserFacingError $error) {
                self::assertStringContainsString('Complete', $error->getMessage());
            }
        }
        self::assertSame(0, $http->getRequestsCount());
    }

    public function testProviderFailuresAndWrongContextAreRejectedWithoutLeakingProviderDetails(): void
    {
        foreach ([
            ['success' => 'true', 'hostname' => 'example.test', 'action' => 'blog_comment'],
            ['success' => true, 'hostname' => 'other.test', 'action' => 'blog_comment'],
            ['success' => true, 'hostname' => 'example.test', 'action' => 'contact'],
            ['success' => true, 'hostname' => 'example.test'],
        ] as $response) {
            $verify = new VerifyTurnstile(new MockHttpClient(new MockResponse(json_encode($response))), 'test');
            try {
                $verify->verify('token', self::SITE, ['example.test'], self::SECRET);
                self::fail('Only a boolean success for the expected action and hostname is accepted.');
            } catch (UserFacingError $error) {
                self::assertStringNotContainsString(self::SECRET, $error->getMessage());
            }
        }
        foreach ([
            new MockResponse('not json'),
            new MockResponse('private internal detail', ['http_code' => 503]),
            new MockResponse('', ['error' => 'private network detail']),
        ] as $response) {
            try {
                (new VerifyTurnstile(new MockHttpClient($response), 'test'))->verify('token', self::SITE, ['example.test'], self::SECRET);
                self::fail('Unavailable verification must fail closed.');
            } catch (UserFacingError $error) {
                self::assertStringContainsString('temporarily unavailable', $error->getMessage());
                self::assertStringNotContainsString('private', $error->getMessage());
            }
        }
    }

    public function testOfficialDummyResponsesAreAcceptedOnlyForAnExactDummyPairLocally(): void
    {
        $response = '{"success":true,"hostname":"example.com"}';
        (new VerifyTurnstile(new MockHttpClient(new MockResponse($response)), 'test'))
            ->verify('XXXX.DUMMY.TOKEN.XXXX', CaptchaPlugin::TEST_SITE_KEYS[0], ['localhost'], CaptchaPlugin::TEST_SECRETS[0]);
        foreach (['prod', 'staging'] as $environment) {
            $http = new MockHttpClient();
            try {
                (new VerifyTurnstile($http, $environment))->verify('token', CaptchaPlugin::TEST_SITE_KEYS[0], ['localhost'], CaptchaPlugin::TEST_SECRETS[0]);
                self::fail('Dummy keys are never accepted outside local environments.');
            } catch (UserFacingError) {
                self::assertSame(0, $http->getRequestsCount());
            }
        }
        try {
            (new VerifyTurnstile(new MockHttpClient(new MockResponse($response)), 'test'))
                ->verify('token', CaptchaPlugin::TEST_SITE_KEYS[0], ['localhost'], self::SECRET);
            self::fail('A site key alone cannot bypass action or hostname validation.');
        } catch (UserFacingError $error) {
            self::assertStringContainsString('matched to this site', $error->getMessage());
        }
    }
}
