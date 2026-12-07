<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Http;

use Cms89\Cms\Identity\Application\RegistrationSettings;
use Cms89\Cms\Identity\Application\UserConflict;
use Cms89\Cms\Identity\UI\Form\AccountSettingsType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
final class AccountSettingsController extends AbstractController
{
    public function __construct(#[Autowire('%env(MAILER_DSN)%')] private readonly string $mailerDsn)
    {
    }

    #[Route('/admin/settings/accounts', name: 'admin_account_settings', methods: ['GET', 'POST'])]
    public function settings(Request $request, RegistrationSettings $settings): Response
    {
        $current = $settings->get();
        $form = $this->createForm(AccountSettingsType::class, ['registrationEnabled' => $current->registrationEnabled, 'version' => $current->version]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $settings->configure($data['registrationEnabled'], (int) $data['version']);
                $this->addFlash('success', 'Registration settings saved.');

                return $this->redirectToRoute('admin_account_settings', status: 303);
            } catch (UserConflict $error) {
                $form->addError(new FormError($error->getMessage()));
                $status = 409;
            }
        }

        return $this->render('@identity/member/settings.html.twig', ['form' => $form, 'mail_delivery_disabled' => str_starts_with($this->mailerDsn, 'null://')], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }
}
