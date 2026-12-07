<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\UI\Http;

use Cms89\Cms\Backups\Application\RestoreReviewArchives;
use Cms89\Cms\Backups\Application\RestoreReviewUnavailable;
use Cms89\Cms\Backups\Application\SiteBackups;
use Cms89\Cms\Backups\Contracts\BackupReviewChanged;
use Cms89\Cms\Backups\UI\Form\RestoreConfirmType;
use Cms89\Cms\Backups\UI\Form\RestoreUploadType;
use Cms89\Cms\Shared\Error\UserFacingError;
use Psr\Log\LoggerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\HeaderUtils;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
final class BackupController extends AbstractController
{
    public function __construct(private readonly LoggerInterface $logger, private readonly ClockInterface $clock)
    {
    }

    #[Route('/admin/backups', name: 'admin_backups', methods: ['GET', 'POST'])]
    public function index(Request $request, SiteBackups $backups, RestoreReviewArchives $archives): Response
    {
        try {
            $archives->prune();
        } catch (\Exception $error) {
            $this->logger->warning('Could not clean up expired backup reviews.', ['exception' => $error]);
        }

        $session = $request->getSession();
        $pending = $session->get('backup_review');
        $form = $this->createForm(RestoreUploadType::class);
        $form->handleRequest($request);
        $status = $form->isSubmitted() ? Response::HTTP_UNPROCESSABLE_ENTITY : Response::HTTP_OK;
        if ($form->isSubmitted() && $form->isValid()) {
            $upload = $form->get('archive')->getData();
            assert($upload instanceof UploadedFile);
            try {
                $staged = $archives->stage($upload);
                $staged['confirmation'] = bin2hex(random_bytes(16));
                $session->set('backup_review', $staged);
                if (is_array($pending)) {
                    $archives->discard($pending);
                }

                return $this->redirectToRoute('admin_backup_review', ['id' => $staged['id']], Response::HTTP_SEE_OTHER);
            } catch (UserFacingError $error) {
                $form->addError(new FormError($error->getMessage()));
            } catch (\Exception $error) {
                $this->logger->error('Could not stage a backup archive for review.', ['exception' => $error]);
                $form->addError(new FormError('The archive could not be staged. Choose the ZIP again and retry.'));
                $status = Response::HTTP_SERVICE_UNAVAILABLE;
            }
        }

        $recovery = $session->get('backup_recovery');
        if (is_string($recovery) && preg_match('/^[a-f0-9]{32}$/D', $recovery)) {
            try {
                $recovery = $this->isRegularFile($backups->directory().'/'.$recovery.'.zip') ? $recovery : null;
            } catch (\Exception $error) {
                $this->logger->warning('Could not check the recovery archive stored for this session.', ['exception' => $error]);
                $recovery = null;
            }
        } else {
            $recovery = null;
        }

        return $this->render('@backups/index.html.twig', [
            'form' => $form,
            'recovery' => $recovery,
            'pending_id' => is_array($pending) && ($pending['expires'] ?? 0) > $this->clock->now()->getTimestamp() ? ($pending['id'] ?? null) : null,
        ], new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/admin/backups/export', name: 'admin_backup_export', methods: ['POST'])]
    public function export(Request $request, SiteBackups $backups): Response
    {
        if (!$this->isCsrfTokenValid('backup_export', $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException();
        }
        try {
            $path = $backups->export();
        } catch (UserFacingError $error) {
            $this->addFlash('error', $error->getMessage());

            return $this->redirectToRoute('admin_backups', status: Response::HTTP_SEE_OTHER);
        } catch (\Exception $error) {
            $this->logger->error('Could not export a content archive.', ['exception' => $error]);
            $this->addFlash('error', 'The content archive could not be created. Try downloading it again.');

            return $this->redirectToRoute('admin_backups', status: Response::HTTP_SEE_OTHER);
        }

        return $this->download($path, 'cms89-content-'.date('Y-m-d-His').'.zip')->deleteFileAfterSend();
    }

    #[Route('/admin/backups/review/{id}', name: 'admin_backup_review', methods: ['GET', 'POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function review(
        string $id,
        Request $request,
        SiteBackups $backups,
        RestoreReviewArchives $archives,
    ): Response {
        $pending = $this->ownedReview($request, $id);
        $confirmation = $pending['confirmation'] ?? $pending['review']['fingerprint'];
        $form = $this->createForm(RestoreConfirmType::class, options: ['csrf_token_id' => 'backup_restore_'.$id.'_'.$confirmation]);
        $form->handleRequest($request);
        $needsRecheck = $pending['needsRecheck'] ?? false;
        $status = $form->isSubmitted() ? ($needsRecheck ? Response::HTTP_CONFLICT : Response::HTTP_UNPROCESSABLE_ENTITY) : Response::HTTP_OK;
        $confirmed = !$needsRecheck && $form->isSubmitted() && $form->isValid();
        $recovery = null;
        $reviewError = null;

        try {
            $recovery = $archives->useArchive($pending, static fn (string $path): ?string => $confirmed ? $backups->restore($path, $pending['review']['fingerprint']) : null);
        } catch (RestoreReviewUnavailable $error) {
            return $this->unavailableReview($request, $archives, $pending, $error);
        } catch (BackupReviewChanged) {
            $pending['needsRecheck'] = $needsRecheck = true;
            $request->getSession()->set('backup_review', $pending);
            $status = Response::HTTP_CONFLICT;
        } catch (UserFacingError $error) {
            $reviewError = $error->getMessage();
            $status = Response::HTTP_UNPROCESSABLE_ENTITY;
        } catch (\Exception $error) {
            $this->logger->error('Could not complete the archive review or restore.', ['exception' => $error]);
            $reviewError = 'The archive could not be processed. Try again from this review.';
            $status = Response::HTTP_SERVICE_UNAVAILABLE;
        }

        if (null !== $recovery) {
            $request->getSession()->set('backup_recovery', basename($recovery, '.zip'));
            $request->getSession()->remove('backup_review');
            $archives->discard($pending);
            $this->addFlash('success', 'Content restored. Preview links were revoked and publication schedules paused. Download the recovery archive below.');

            return $this->redirectToRoute('admin_backups', status: Response::HTTP_SEE_OTHER);
        }

        return $this->render('@backups/review.html.twig', [
            'id' => $id,
            'form' => $form,
            'review' => $pending['review'],
            'needs_recheck' => $needsRecheck,
            'review_error' => $reviewError,
        ], new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/admin/backups/review/{id}/{action}', name: 'admin_backup_review_action', methods: ['POST'], requirements: ['id' => '[a-f0-9]{32}', 'action' => 'discard|recheck'])]
    public function reviewAction(
        string $id,
        string $action,
        Request $request,
        SiteBackups $backups,
        RestoreReviewArchives $archives,
    ): Response {
        $pending = $this->ownedReview($request, $id);
        if (!$this->isCsrfTokenValid('backup_review_'.$action.'_'.$id, $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException();
        }
        if ('discard' === $action) {
            $request->getSession()->remove('backup_review');
            $archives->discard($pending);
            $this->addFlash('success', 'Archive review cancelled.');

            return $this->redirectToRoute('admin_backups', status: Response::HTTP_SEE_OTHER);
        }

        try {
            $pending['review'] = $archives->useArchive($pending, $backups->review(...));
            $pending['confirmation'] = bin2hex(random_bytes(16));
            unset($pending['needsRecheck']);
            $request->getSession()->set('backup_review', $pending);
            $this->addFlash('success', 'Archive rechecked. Review its contents before confirming the restore.');
        } catch (RestoreReviewUnavailable $error) {
            return $this->unavailableReview($request, $archives, $pending, $error);
        } catch (UserFacingError $error) {
            $this->addFlash('error', $error->getMessage());
        } catch (\Exception $error) {
            $this->logger->error('Could not recheck a staged archive.', ['exception' => $error]);
            $this->addFlash('error', 'The archive could not be rechecked. Try again from this review.');
        }

        return $this->redirectToRoute('admin_backup_review', ['id' => $id], Response::HTTP_SEE_OTHER);
    }

    #[Route('/admin/backups/recovery/{id}', name: 'admin_backup_recovery', methods: ['GET'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function recovery(string $id, Request $request, SiteBackups $backups): Response
    {
        if ($request->getSession()->get('backup_recovery') !== $id) {
            throw $this->createNotFoundException();
        }

        try {
            $path = $backups->directory().'/'.$id.'.zip';
            if ($this->isRegularFile($path)) {
                return $this->download($path, 'cms89-before-restore.zip');
            }
        } catch (\Exception $error) {
            $this->logger->warning('Could not open a recovery archive.', ['exception' => $error]);
        }
        $this->addFlash('error', 'The recovery archive could not be opened. Check whether it is still available on the server.');

        return $this->redirectToRoute('admin_backups', status: Response::HTTP_SEE_OTHER);
    }

    private function ownedReview(Request $request, string $id): array
    {
        $pending = $request->getSession()->get('backup_review');
        if (!is_array($pending) || ($pending['id'] ?? null) !== $id) {
            throw $this->createNotFoundException();
        }

        return $pending;
    }

    private function unavailableReview(
        Request $request,
        RestoreReviewArchives $archives,
        array $pending,
        RestoreReviewUnavailable $error,
    ): RedirectResponse {
        $request->getSession()->remove('backup_review');
        $archives->discard($pending);
        $this->addFlash('error', $error->getMessage());

        return $this->redirectToRoute('admin_backups', status: Response::HTTP_SEE_OTHER);
    }

    private function download(string $path, string $name): BinaryFileResponse
    {
        if (!$this->isRegularFile($path)) {
            throw $this->createNotFoundException();
        }
        $response = new BinaryFileResponse($path, headers: ['Cache-Control' => 'private, no-store', 'X-Content-Type-Options' => 'nosniff']);
        $response->setContentDisposition(HeaderUtils::DISPOSITION_ATTACHMENT, $name);

        return $response;
    }

    private function isRegularFile(string $path): bool
    {
        return !is_link($path) && is_file($path);
    }
}
