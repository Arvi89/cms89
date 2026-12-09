<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\Captcha\Application\CaptchaSecret;
use Cms89\Captcha\Application\VerifyTurnstile;
use Cms89\Captcha\CaptchaPlugin;
use Cms89\Captcha\UI\Form\TurnstileProtection;
use Cms89\Cms\Forms\Contracts\PublicForm;
use Cms89\Cms\Forms\UI\ProtectionType;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Form\Extension\Validator\ValidatorExtension;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\Forms;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\RateLimiter\RateLimiterFactory;
use Symfony\Component\RateLimiter\Storage\InMemoryStorage;
use Symfony\Component\Validator\Validation;
use Symfony\Contracts\Translation\TranslatorInterface;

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

    /** The protection group of a public form, as the CMS builds it. */
    private function group(TurnstileProtection $protection, PublicForm $form): FormInterface
    {
        $factory = Forms::createFormFactoryBuilder()->addExtension(new ValidatorExtension(Validation::createValidator()))->getFormFactory();
        $group = $factory->createNamedBuilder(PublicForm::GROUP, ProtectionType::class);
        $protection->buildForm($group, $form);

        return $group->getForm();
    }

    private function protection(
        MockHttpClient $http,
        bool $enabled = true,
        array $settings = [],
        ?CaptchaSecret $secret = null,
        string $environment = 'test',
        int $attempts = 100,
        ?RequestStack $requests = null,
    ): TurnstileProtection {
        $plugins = $this->createStub(PluginManager::class);
        $plugins->method('isEnabled')->willReturn($enabled);
        $plugins->method('settings')->willReturn($this->settings($settings));
        $secret ??= $this->secret();
        $limiter = new RateLimiterFactory(['id' => 'captcha', 'policy' => 'fixed_window', 'limit' => $attempts, 'interval' => '10 minutes'], new InMemoryStorage());
        $requests ??= $this->requestFrom('203.0.113.7');

        return new TurnstileProtection(
            $plugins, new CaptchaPlugin($secret, $environment), $secret, new VerifyTurnstile($http, $environment),
            self::getContainer()->get(TranslatorInterface::class), $limiter, $requests,
        );
    }

    private function requestFrom(string $ip, ?RequestStack $requests = null): RequestStack
    {
        $requests ??= new RequestStack();
        $requests->pop();
        $requests->push(Request::create('/forgot-password', 'POST', server: ['REMOTE_ADDR' => $ip]));

        return $requests;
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

            return new MockResponse(json_encode(['success' => true, 'hostname' => 'EXAMPLE.TEST', 'action' => 'contact']));
        });
        (new VerifyTurnstile($http, 'test'))->verify('valid-token', 'contact', self::SITE, ['example.test'], self::SECRET);
        self::assertSame(1, $http->getRequestsCount());
    }

    public function testEachPublicFormShowsTheWidgetWithItsPurposeAsActionAndTheSiteLanguage(): void
    {
        $view = $this->group($this->protection(new MockHttpClient()), new PublicForm('register', 'fr'))->createView()->children['captcha'];
        self::assertSame(self::SITE, $view->vars['captcha_site_key']);
        self::assertSame('register', $view->vars['captcha_action']);
        self::assertSame('fr', $view->vars['captcha_language']);
        self::assertSame('fr', $view->vars['captcha_widget_language']);
        self::assertFalse($view->vars['captcha_unavailable']);
        $view = $this->group($this->protection(new MockHttpClient()), new PublicForm('register', 'pt_BR'))->createView()->children['captcha'];
        self::assertSame('pt-br', $view->vars['captcha_widget_language'], 'Turnstile writes languages with a hyphen.');
    }

    public function testInvalidAndExpiredTokensAreRefusedAndTheWidgetComesBackEmpty(): void
    {
        $http = new MockHttpClient(new MockResponse('{"success":false,"error-codes":["timeout-or-duplicate"]}'));
        $protection = $this->protection($http);
        $form = new PublicForm('comment', 'en');
        $group = $this->group($protection, $form);
        $group->submit(['captcha' => 'spent-token']);
        self::assertStringContainsString('failed or expired', (string) $protection->verify($group, $form));
        self::assertSame('', $group->createView()->children['captcha']->vars['value'], 'A re-render never reuses a spent token.');
    }

    public function testRefusalsAreInTheSiteLanguage(): void
    {
        $http = new MockHttpClient(new MockResponse('{"success":false}'));
        $protection = $this->protection($http);
        $form = new PublicForm('contact', 'fr');
        $group = $this->group($protection, $form);
        $group->submit(['captcha' => 'spent-token']);
        self::assertSame('La vérification de sécurité a échoué ou expiré. Recommencez-la. Rien n’a été envoyé.', $protection->verify($group, $form));
        $group = $this->group($protection, $form);
        $group->submit(['captcha' => '']);
        self::assertSame('Terminez la vérification de sécurité avant d’envoyer le formulaire.', $protection->verify($group, $form));
    }

    public function testATokenSolvedForAnotherFormIsRefused(): void
    {
        $http = new MockHttpClient(new MockResponse(json_encode(['success' => true, 'hostname' => 'example.test', 'action' => 'comment'])));
        $protection = $this->protection($http);
        $form = new PublicForm('register', 'en');
        $group = $this->group($protection, $form);
        $group->submit(['captcha' => 'token-from-a-comment-form']);
        self::assertStringContainsString('could not be matched to this form', (string) $protection->verify($group, $form));
    }

    public function testDisabledPluginAddsNoWidgetAndMakesNoProviderRequest(): void
    {
        $http = new MockHttpClient();
        $protection = $this->protection($http, false);
        $form = new PublicForm('comment', 'en');
        $group = $this->group($protection, $form);
        self::assertFalse($group->has('captcha'));
        $group->submit(['captcha' => 'token-from-before-disable']);
        self::assertTrue($group->isValid(), 'A token left from before the plugin was disabled is ignored.');
        self::assertNull($protection->verify($group, $form));
        self::assertSame(0, $http->getRequestsCount());
    }

    public function testAFormBuiltBeforeThePluginWasSwitchedOnIsRefusedRatherThanLetThrough(): void
    {
        $http = new MockHttpClient();
        $form = new PublicForm('register', 'en');
        $group = $this->group($this->protection($http, false), $form);
        $group->submit([]);
        self::assertStringContainsString('temporarily unavailable', (string) $this->protection($http)->verify($group, $form));
        self::assertSame(0, $http->getRequestsCount());
    }

    public function testAnUnusableSetupSaysVerificationIsUnavailableInsteadOfAskingForAChallenge(): void
    {
        $http = new MockHttpClient();
        $protection = $this->protection($http, settings: ['siteKey' => CaptchaPlugin::TEST_SITE_KEYS[0]], environment: 'prod');
        $form = new PublicForm('contact', 'en');
        $group = $this->group($protection, $form);
        self::assertTrue($group->createView()->children['captcha']->vars['captcha_unavailable']);
        $group->submit(['captcha' => '']);
        self::assertStringContainsString('temporarily unavailable', (string) $protection->verify($group, $form));
        self::assertSame(0, $http->getRequestsCount());
    }

    public function testVerificationAttemptsAreLimitedPerNetworkButAMissingTokenUsesNone(): void
    {
        $http = new MockHttpClient(fn () => new MockResponse('{"success":false}'));
        $protection = $this->protection($http, attempts: 2);
        $form = new PublicForm('password_reset', 'fr');
        $verify = function (string $token) use ($protection, $form): ?string {
            $group = $this->group($protection, $form);
            $group->submit(['captcha' => $token]);

            return $protection->verify($group, $form);
        };
        self::assertStringContainsString('Terminez la vérification', (string) $verify(''));
        self::assertStringContainsString('a échoué ou expiré', (string) $verify('junk-1'));
        self::assertStringContainsString('a échoué ou expiré', (string) $verify('junk-2'));
        self::assertSame('Trop de vérifications échouées depuis votre réseau. Patientez quelques minutes et réessayez. Rien n’a été envoyé.', $verify('junk-3'));
        self::assertSame(2, $http->getRequestsCount(), 'Refused attempts never reach Cloudflare.');
    }

    public function testOnlyFailedVerificationsCountAndIPv6IsCountedPerNetwork(): void
    {
        $http = new MockHttpClient(fn (string $method, string $url, array $options) => new MockResponse(
            str_contains($options['body'], 'response=passes') ? '{"success":true,"hostname":"example.test","action":"contact"}' : '{"success":false}',
        ));
        $requests = $this->requestFrom('2001:db8:1:2::10');
        $protection = $this->protection($http, attempts: 2, requests: $requests);
        $form = new PublicForm('contact', 'en');
        $verify = function (string $token) use ($protection, $form): ?string {
            $group = $this->group($protection, $form);
            $group->submit(['captcha' => $token]);

            return $protection->verify($group, $form);
        };
        foreach ([1, 2, 3] as $visitor) {
            self::assertNull($verify('passes'), 'A busy shared network whose visitors pass is never held back.');
        }
        self::assertStringContainsString('failed or expired', (string) $verify('junk-1'));
        $this->requestFrom('2001:db8:1:2::99', $requests);
        self::assertStringContainsString('failed or expired', (string) $verify('junk-2'));
        $this->requestFrom('2001:db8:1:2:ffff:ffff:ffff:1', $requests);
        self::assertStringContainsString('Too many failed verifications', (string) $verify('junk-3'), 'Every address of an IPv6 /64 shares one count.');
        $this->requestFrom('2001:db8:1:3::10', $requests);
        self::assertStringContainsString('failed or expired', (string) $verify('junk-4'), 'Another /64 is another network.');
        self::assertSame(6, $http->getRequestsCount());
    }

    public function testACloudflareOutageIsNotCountedAsFailedVerifications(): void
    {
        $outage = true;
        $http = new MockHttpClient(static function () use (&$outage): MockResponse {
            return $outage ? new MockResponse('unavailable', ['http_code' => 503]) : new MockResponse('{"success":false}');
        });
        $protection = $this->protection($http, attempts: 1);
        $form = new PublicForm('contact', 'en');
        $verify = function (string $token) use ($protection, $form): ?string {
            $group = $this->group($protection, $form);
            $group->submit(['captcha' => $token]);

            return $protection->verify($group, $form);
        };
        foreach ([1, 2, 3] as $attempt) {
            self::assertStringContainsString('temporarily unavailable', (string) $verify('solved-'.$attempt));
        }
        $outage = false;
        self::assertStringContainsString('failed or expired', (string) $verify('junk-1'), 'The outage used none of the network\'s failures.');
        self::assertStringContainsString('Too many failed verifications', (string) $verify('junk-2'));
        self::assertSame(4, $http->getRequestsCount());
    }

    public function testEnabledPluginWithMissingSecretFailsClosedWithoutCallingTheProvider(): void
    {
        $http = new MockHttpClient();
        $protection = $this->protection($http, secret: $this->secret(null));
        $form = new PublicForm('comment', 'en');
        $group = $this->group($protection, $form);
        self::assertTrue($group->createView()->children['captcha']->vars['captcha_unavailable']);
        $group->submit(['captcha' => 'token']);
        self::assertStringContainsString('temporarily unavailable', (string) $protection->verify($group, $form));
        self::assertSame(0, $http->getRequestsCount());
    }

    public function testMissingAndOversizedTokensAreRejectedBeforeAnyProviderRequest(): void
    {
        $http = new MockHttpClient();
        $verify = new VerifyTurnstile($http, 'test');
        foreach (['', str_repeat('x', 2049)] as $token) {
            try {
                $verify->verify($token, 'comment', self::SITE, ['example.test'], self::SECRET);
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
            ['success' => 'true', 'hostname' => 'example.test', 'action' => 'comment'],
            ['success' => true, 'hostname' => 'other.test', 'action' => 'comment'],
            ['success' => true, 'hostname' => 'example.test', 'action' => 'contact'],
            ['success' => true, 'hostname' => 'example.test'],
        ] as $response) {
            $verify = new VerifyTurnstile(new MockHttpClient(new MockResponse(json_encode($response))), 'test');
            try {
                $verify->verify('token', 'comment', self::SITE, ['example.test'], self::SECRET);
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
                (new VerifyTurnstile(new MockHttpClient($response), 'test'))->verify('token', 'comment', self::SITE, ['example.test'], self::SECRET);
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
            ->verify('XXXX.DUMMY.TOKEN.XXXX', 'comment', CaptchaPlugin::TEST_SITE_KEYS[0], ['localhost'], CaptchaPlugin::TEST_SECRETS[0]);
        foreach (['prod', 'staging'] as $environment) {
            $http = new MockHttpClient();
            try {
                (new VerifyTurnstile($http, $environment))->verify('token', 'comment', CaptchaPlugin::TEST_SITE_KEYS[0], ['localhost'], CaptchaPlugin::TEST_SECRETS[0]);
                self::fail('Dummy keys are never accepted outside local environments.');
            } catch (UserFacingError) {
                self::assertSame(0, $http->getRequestsCount());
            }
        }
        try {
            (new VerifyTurnstile(new MockHttpClient(new MockResponse($response)), 'test'))
                ->verify('token', 'comment', CaptchaPlugin::TEST_SITE_KEYS[0], ['localhost'], self::SECRET);
            self::fail('A site key alone cannot bypass action or hostname validation.');
        } catch (UserFacingError $error) {
            self::assertStringContainsString('matched to this form', $error->getMessage());
        }
    }
}
