<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Http;

use Cms89\Cms\Forms\Contracts\ClientNetwork;
use Cms89\Cms\Identity\Application\LocalReturnPath;
use Cms89\Cms\Identity\Application\MemberAccounts;
use Cms89\Cms\Identity\Application\RegistrationSettings;
use Cms89\Cms\Identity\Application\UserConflict;
use Cms89\Cms\Identity\Contracts\CurrentIdentity;
use Cms89\Cms\Identity\UI\Form\AccountEmailType;
use Cms89\Cms\Identity\UI\Form\ProfileType;
use Cms89\Cms\Identity\UI\Form\RegistrationType;
use Cms89\Cms\Identity\UI\Form\ResetPasswordType;
use Cms89\Cms\Identity\UI\MemberNavigation;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\DependencyInjection\Attribute\Target;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Contracts\Translation\TranslatorInterface;

#[InSiteLanguage]
final class MemberController extends AbstractController
{
    public function __construct(private readonly TranslatorInterface $translator)
    {
    }

    #[Route('/register', name: 'member_register', methods: ['GET', 'POST'], priority: 20)]
    public function register(
        Request $request,
        MemberAccounts $accounts,
        RegistrationSettings $settings,
        #[Target('account_registration.limiter')] RateLimiterFactoryInterface $limiter,
    ): Response {
        if (!$settings->isOpen()) {
            return $this->render('@identity/member/message.html.twig', ['heading' => 'Registration is closed', 'message' => 'New accounts are currently created by the site administrators.'], new Response(status: 403, headers: ['Cache-Control' => 'no-store']));
        }
        if (null !== $this->getUser()) {
            return $this->redirectToRoute('member_account');
        }
        $form = $this->createForm(RegistrationType::class, ['username' => '', 'displayName' => '', 'email' => '', 'plainPassword' => '', 'returnPath' => LocalReturnPath::validate($request->query->getString('_target_path'), $request->getBaseUrl()) ?? '']);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            if (!$limiter->create(ClientNetwork::of($request))->consume()->isAccepted()) {
                $form->addError($this->refusal('Too many attempts. Please wait a while before trying again.'));
                $status = 429;
            } else {
                try {
                    $accounts->register($data['email'], $data['displayName'], $data['plainPassword'], LocalReturnPath::validate($data['returnPath'], $request->getBaseUrl()), $data['username']);

                    return $this->render('@identity/member/message.html.twig', ['heading' => 'Check your email', 'message' => 'If this address can be registered, a verification link will arrive shortly. Verify your address before signing in.'], new Response(headers: ['Cache-Control' => 'no-store']));
                } catch (UserFacingError $error) {
                    $form->addError($this->refusal($error->getMessage()));
                }
            }
        }

        return $this->render('@identity/member/form.html.twig', ['heading' => 'Create your account', 'description' => 'Join the conversation with a verified email address.', 'form' => $form, 'button' => 'Create account'], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }

    #[Route('/verify-email', name: 'member_verify', methods: ['GET'], priority: 20)]
    public function verify(
        #[MapQueryString] AccountTokenQuery $query,
        MemberAccounts $accounts,
        Request $request,
    ): Response {
        try {
            $accounts->verify($query->token);
            $this->addFlash('success', $this->translator->trans('Your email is verified. You can now sign in.', domain: 'site_member'));
            $return = LocalReturnPath::validate($query->_target_path, $request->getBaseUrl());

            return $this->redirectToRoute('cms89_login', null === $return ? [] : ['_target_path' => $return]);
        } catch (UserFacingError $error) {
            return $this->render('@identity/member/message.html.twig', ['heading' => 'This link is no longer valid', 'message' => $error->getMessage()], new Response(status: 422, headers: ['Cache-Control' => 'no-store']));
        }
    }

    #[Route('/verify-email/resend', name: 'member_verification_resend', methods: ['GET', 'POST'], priority: 20)]
    public function resend(
        Request $request,
        MemberAccounts $accounts,
        #[Target('account_email.limiter')] RateLimiterFactoryInterface $limiter,
        #[Target('account_email_ip.limiter')] RateLimiterFactoryInterface $ipLimiter,
    ): Response {
        return $this->emailRequest($request, $accounts, $limiter, $ipLimiter, false);
    }

    #[Route('/forgot-password', name: 'member_forgot_password', methods: ['GET', 'POST'], priority: 20)]
    public function forgot(
        Request $request,
        MemberAccounts $accounts,
        #[Target('account_email.limiter')] RateLimiterFactoryInterface $limiter,
        #[Target('account_email_ip.limiter')] RateLimiterFactoryInterface $ipLimiter,
    ): Response {
        return $this->emailRequest($request, $accounts, $limiter, $ipLimiter, true);
    }

    #[Route('/reset-password', name: 'member_reset_password', methods: ['GET', 'POST'], priority: 20)]
    public function reset(
        Request $request,
        MemberAccounts $accounts,
        #[MapQueryString] AccountTokenQuery $query = new AccountTokenQuery(),
    ): Response {
        $form = $this->createForm(ResetPasswordType::class, ['token' => $query->token, 'plainPassword' => '']);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $accounts->resetPassword($data['token'], $data['plainPassword']);
                $this->addFlash('success', $this->translator->trans('Your password was changed. Sign in with your new password.', domain: 'site_member'));

                return $this->redirectToRoute('cms89_login');
            } catch (UserFacingError $error) {
                $form->addError($this->refusal($error->getMessage()));
            }
        }

        return $this->render('@identity/member/form.html.twig', ['heading' => 'Choose a new password', 'description' => 'Reset links expire after one hour and can be used once.', 'form' => $form, 'button' => 'Reset password'], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }

    #[IsGranted('ROLE_USER')]
    #[Route('/account', name: 'member_account', methods: ['GET', 'POST'], priority: 20)]
    public function profile(
        Request $request,
        MemberAccounts $accounts,
        CurrentIdentity $identity,
        Security $security,
        MemberNavigation $navigation,
    ): Response {
        $account = $accounts->profile($identity->id() ?? throw $this->createAccessDeniedException());
        $form = $this->createForm(ProfileType::class, ['username' => $account->username, 'displayName' => $account->displayName, 'currentPassword' => '', 'plainPassword' => '', 'version' => $account->version]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $accounts->updateProfile($account->id, $data['displayName'], (int) $data['version'], '' === $data['plainPassword'] ? null : $data['plainPassword'], $data['currentPassword'], $data['username']);
                $response = $security->logout(false) ?? new Response();
                $response->setStatusCode(303);
                $response->headers->set('Location', $this->generateUrl('cms89_login'));
                $this->addFlash('success', $this->translator->trans('Your account was updated. Sign in again with your current details.', domain: 'site_member'));

                return $response;
            } catch (UserConflict $error) {
                $form->addError($this->refusal($error->getMessage()));
                $status = 409;
            } catch (UserFacingError $error) {
                $form->addError($this->refusal($error->getMessage()));
            }
        }

        return $this->render('@identity/member/profile.html.twig', ['account' => $account, 'form' => $form, 'member_links' => $navigation->links()], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }

    private function emailRequest(
        Request $request,
        MemberAccounts $accounts,
        RateLimiterFactoryInterface $limiter,
        RateLimiterFactoryInterface $ipLimiter,
        bool $reset,
    ): Response {
        $form = $this->createForm(AccountEmailType::class, ['email' => ''], ['public_form' => $reset ? 'password_reset' : 'verification_email']);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            $network = ClientNetwork::of($request);
            $key = hash('sha256', strtolower(trim($data['email']))).'|'.$network;
            if (!$ipLimiter->create($network)->consume()->isAccepted() || !$limiter->create($key)->consume()->isAccepted()) {
                $form->addError($this->refusal('Too many attempts. Please wait a while before trying again.'));
                $status = 429;
            } else {
                if ($reset) {
                    $accounts->requestPasswordReset($data['email']);
                } else {
                    $accounts->requestVerification($data['email']);
                }

                return $this->render('@identity/member/message.html.twig', ['heading' => 'Check your email', 'message' => $reset ? 'If an eligible account uses that address, a password-reset link will arrive shortly.' : 'If an unverified account uses that address, a new verification link will arrive shortly.'], new Response(headers: ['Cache-Control' => 'no-store']));
            }
        }

        return $this->render('@identity/member/form.html.twig', ['heading' => $reset ? 'Forgot your password?' : 'Request a verification link', 'description' => 'Enter the address you used for your account.', 'form' => $form, 'button' => $reset ? 'Send reset link' : 'Send verification link'], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }

    /** A message from the account rules, in the site's language. */
    private function refusal(string $message): FormError
    {
        return new FormError($this->translator->trans($message, domain: 'site_member'));
    }
}
