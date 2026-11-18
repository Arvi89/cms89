<?php

declare(strict_types=1);

namespace App\Backups\UI\Http;

use App\Backups\Application\SiteBackups;
use App\Backups\UI\Form\RestoreConfirmType;
use App\Backups\UI\Form\RestoreUploadType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\HeaderUtils;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
final class BackupController extends AbstractController
{
    #[Route('/admin/backups', name: 'admin_backups', methods: ['GET', 'POST'])]
    public function index(Request $request, SiteBackups $backups): Response
    {
        $form = $this->createForm(RestoreUploadType::class);
        $form->handleRequest($request);
        $status = 200;
        if ($form->isSubmitted()) {
            $status = 422;
            if ($form->isValid()) {
                $upload = $form->get('archive')->getData();
                assert($upload instanceof UploadedFile);
                $id = bin2hex(random_bytes(16));
                $path = $backups->directory().'/'.$id.'.zip';
                try {
                    $upload->move($backups->directory(), $id.'.zip');
                    $review = $backups->review($path);
                    $old = $request->getSession()->get('backup_review');
                    if (is_array($old) && preg_match('/^[a-f0-9]{32}$/D', $old['id'] ?? '')) {
                        @unlink($backups->directory().'/'.$old['id'].'.zip');
                    }
                    $request->getSession()->set('backup_review', ['id' => $id, 'hash' => hash_file('sha256', $path), 'review' => $review, 'expires' => time() + 1800]);

                    return $this->redirectToRoute('admin_backup_review', ['id' => $id], 303);
                } catch (\DomainException|\JsonException $e) {
                    @unlink($path);
                    $form->addError(new FormError($e->getMessage()));
                }
            }
        }

        return $this->render('@backups/index.html.twig', ['form' => $form, 'recovery' => $request->getSession()->get('backup_recovery')], new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/admin/backups/export', name: 'admin_backup_export', methods: ['POST'])]
    public function export(Request $request, SiteBackups $backups): Response
    {
        if (!$this->isCsrfTokenValid('backup_export', $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException();
        }
        try {
            $path = $backups->export();
        } catch (\DomainException $e) {
            $this->addFlash('error', $e->getMessage());

            return $this->redirectToRoute('admin_backups', status: 303);
        }

        return $this->download($path, 'cms89-content-'.date('Y-m-d-His').'.zip')->deleteFileAfterSend();
    }

    #[Route('/admin/backups/review/{id}', name: 'admin_backup_review', methods: ['GET', 'POST'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function review(string $id, Request $request, SiteBackups $backups): Response
    {
        $pending = $request->getSession()->get('backup_review');
        $path = $backups->directory().'/'.$id.'.zip';
        if (!is_array($pending) || $pending['id'] !== $id || $pending['expires'] < time() || !is_file($path) || !hash_equals($pending['hash'], hash_file('sha256', $path))) {
            throw $this->createNotFoundException('Upload and review the archive again.');
        }
        $form = $this->createForm(RestoreConfirmType::class);
        $form->handleRequest($request);
        $status = 200;
        if ($form->isSubmitted()) {
            $status = 422;
            if ($form->isValid()) {
                try {
                    $recovery = $backups->restore($path, $pending['review']['fingerprint']);
                    $request->getSession()->set('backup_recovery', basename($recovery, '.zip'));
                    $request->getSession()->remove('backup_review');
                    unlink($path);
                    $this->addFlash('success', 'Content restored. Preview links were revoked; publication schedules are paused. A recovery archive is ready below.');

                    return $this->redirectToRoute('admin_backups', status: 303);
                } catch (\DomainException $e) {
                    $form->addError(new FormError($e->getMessage()));
                }
            }
        }

        return $this->render('@backups/review.html.twig', ['form' => $form, 'review' => $pending['review']], new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/admin/backups/recovery/{id}', name: 'admin_backup_recovery', methods: ['GET'], requirements: ['id' => '[a-f0-9]{32}'])]
    public function recovery(string $id, Request $request, SiteBackups $backups): Response
    {
        if ($request->getSession()->get('backup_recovery') !== $id) {
            throw $this->createNotFoundException();
        }

        return $this->download($backups->directory().'/'.$id.'.zip', 'cms89-before-restore.zip');
    }

    private function download(string $path, string $name): BinaryFileResponse
    {
        if (!is_file($path)) {
            throw $this->createNotFoundException();
        }
        $response = new BinaryFileResponse($path, headers: ['Cache-Control' => 'private, no-store', 'X-Content-Type-Options' => 'nosniff']);
        $response->setContentDisposition(HeaderUtils::DISPOSITION_ATTACHMENT, $name);

        return $response;
    }
}
