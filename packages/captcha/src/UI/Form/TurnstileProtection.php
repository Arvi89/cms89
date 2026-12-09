<?php

declare(strict_types=1);

namespace Cms89\Captcha\UI\Form;

use Cms89\Captcha\Application\CaptchaSecret;
use Cms89\Captcha\Application\VerifyTurnstile;
use Cms89\Captcha\CaptchaPlugin;
use Cms89\Cms\Forms\Contracts\PublicForm;
use Cms89\Cms\Forms\Contracts\PublicFormProtection;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsTaggedItem;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Contracts\Translation\TranslatorInterface;

/**
 * Asks visitors to pass a Cloudflare Turnstile challenge on every public form while the plugin is enabled.
 * Each form's purpose is the challenge's action, so a token solved for one form is refused by another.
 */
#[AsTaggedItem(priority: 0)]
final readonly class TurnstileProtection implements PublicFormProtection
{
    public const string FIELD = 'captcha';
    public const string TOO_MANY = 'Too many verification attempts from your network. Please wait a few minutes and try again. Nothing was sent.';

    public function __construct(
        private PluginManager $plugins,
        private CaptchaPlugin $definition,
        private CaptchaSecret $secrets,
        private VerifyTurnstile $verifier,
        private TranslatorInterface $translator,
        #[Target('cms89_captcha_verification.limiter')] private RateLimiterFactoryInterface $attempts,
        private RequestStack $requests,
    ) {
    }

    public function buildForm(FormBuilderInterface $group, PublicForm $form): void
    {
        $settings = $this->activeSettings();
        if (null === $settings) {
            return;
        }
        $group->add(self::FIELD, TurnstileType::class, [
            'site_key' => $settings['siteKey'],
            'action' => $form->purpose,
            'language' => $form->language,
            'unavailable' => null !== $this->definition->enableProblem($settings),
        ]);
    }

    public function verify(FormInterface $group, PublicForm $form): ?string
    {
        $settings = $this->activeSettings();
        if (null === $settings) {
            return null;
        }
        try {
            // No field means the plugin was switched on while this form was being built: never let it through unchecked.
            // A problem with the saved setup, such as development keys in production, refuses before any provider call.
            if (!$group->has(self::FIELD) || null !== $this->definition->enableProblem($settings)
                || null === ($secret = $this->secrets->get())) {
                return $this->trans(VerifyTurnstile::UNAVAILABLE, $form);
            }
            $token = $group->get(self::FIELD)->getData();
            $token = is_string($token) ? $token : '';
            // Only a token reaches Cloudflare; a missing one is refused below without a request, and without using the quota.
            if ('' !== trim($token) && !$this->attempts->create($this->requests->getMainRequest()?->getClientIp() ?? 'unknown')->consume()->isAccepted()) {
                return $this->trans(self::TOO_MANY, $form);
            }
            $this->verifier->verify($token, $form->purpose, $settings['siteKey'], $settings['hostnames'], $secret);
        } catch (UserFacingError $refusal) {
            return $this->trans($refusal->getMessage(), $form);
        } catch (\Throwable) {
            return $this->trans(VerifyTurnstile::UNAVAILABLE, $form);
        }

        return null;
    }

    /** @return array<string, mixed>|null */
    private function activeSettings(): ?array
    {
        return $this->plugins->isEnabled('captcha') ? $this->plugins->settings('captcha') : null;
    }

    private function trans(string $message, PublicForm $form): string
    {
        return $this->translator->trans($message, domain: 'captcha', locale: $form->language);
    }
}
