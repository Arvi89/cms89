<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Http;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\SettingsConflict;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\Cms\Site\UI\Form\SiteIdentityType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
final class SiteIdentityController extends AbstractController
{
    #[Route('/admin/site/settings', name: 'admin_site_settings', methods: ['GET', 'POST'])]
    public function settings(Request $request, SiteConfiguration $configuration): Response
    {
        $current = $configuration->get();
        $form = $this->createForm(SiteIdentityType::class, [...$current->identity, 'version' => $current->version]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? 422 : 200;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            $version = (int) $data['version'];
            unset($data['version']);
            $data['language'] ??= $current->identity['language'];
            try {
                $configuration->saveIdentity($version, $data);
                $this->addFlash('success', 'Site settings saved. All themes now use your updated identity.');

                return $this->redirectToRoute('admin_site_settings', status: 303);
            } catch (SettingsConflict $error) {
                $form->addError(new FormError($error->getMessage()));
                $status = 409;
            } catch (UserFacingError $error) {
                $form->addError(new FormError($error->getMessage()));
            }
        }

        return $this->render('@site/settings.html.twig', ['form' => $form, 'conflict' => 409 === $status], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }
}
