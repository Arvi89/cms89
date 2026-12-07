<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\UI\Http;

use Cms89\Cms\Comments\Application\CommentConflict;
use Cms89\Cms\Comments\Application\ManageCommentSettings;
use Cms89\Cms\Comments\UI\Form\CommentSettingsType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
final class CommentSettingsController extends AbstractController
{
    #[Route('/admin/comments/settings', name: 'admin_comment_settings', methods: ['GET', 'POST'])]
    public function settings(Request $request, ManageCommentSettings $settings): Response
    {
        $current = $settings->get();
        $form = $this->createForm(CommentSettingsType::class, [
            'requireApproval' => $current->requireApproval, 'version' => $current->version,
            'cooldownSeconds' => $current->cooldownSeconds, 'minuteLimit' => $current->minuteLimit,
            'hourlyLimit' => $current->hourlyLimit, 'ipMinuteLimit' => $current->ipMinuteLimit,
            'ipHourlyLimit' => $current->ipHourlyLimit,
            'duplicateWindowMinutes' => (int) ceil($current->duplicateWindowSeconds / 60),
        ]);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? Response::HTTP_UNPROCESSABLE_ENTITY : Response::HTTP_OK;
        if ($form->isSubmitted() && $form->isValid()) {
            $data = $form->getData();
            try {
                $settings->configure($data['requireApproval'], (int) $data['version'], [
                    'cooldownSeconds' => $data['cooldownSeconds'], 'minuteLimit' => $data['minuteLimit'],
                    'hourlyLimit' => $data['hourlyLimit'], 'ipMinuteLimit' => $data['ipMinuteLimit'],
                    'ipHourlyLimit' => $data['ipHourlyLimit'],
                    'duplicateWindowSeconds' => $data['duplicateWindowMinutes'] * 60,
                ]);
                $this->addFlash('success', 'Comment settings saved.');

                return $this->redirectToRoute('admin_comment_settings', status: Response::HTTP_SEE_OTHER);
            } catch (CommentConflict $error) {
                $form->addError(new FormError($error->getMessage()));
                $status = Response::HTTP_CONFLICT;
            } catch (UserFacingError $error) {
                $form->addError(new FormError($error->getMessage()));
            }
        }

        return $this->render('@comments/admin/settings.html.twig', ['form' => $form], new Response(status: $status, headers: ['Cache-Control' => 'no-store']));
    }
}
