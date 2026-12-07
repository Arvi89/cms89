<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\UI\Http;

use Cms89\Cms\Media\Application\ReadMediaFile;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\ResponseHeaderBag;
use Symfony\Component\Routing\Attribute\Route;

final class FileController extends AbstractController
{
    #[Route('/media/files/{id}', name: 'media_file', methods: ['GET'], requirements: ['id' => '[a-f0-9]{64}\.pdf'], priority: 20)]
    public function __invoke(string $id, ReadMediaFile $read): BinaryFileResponse
    {
        $file = $read($id, $this->isGranted('ROLE_EDITOR'));
        if (null === $file) {
            throw $this->createNotFoundException();
        }
        $response = new BinaryFileResponse($file->path, headers: [
            'Content-Type' => 'application/pdf',
            'X-Content-Type-Options' => 'nosniff',
            'Content-Security-Policy' => "sandbox; default-src 'none'",
            'Cache-Control' => 'private, no-store',
        ], public: false);
        $filename = $file->filename ?: 'document.pdf';
        if (!str_ends_with(strtolower($filename), '.pdf')) {
            $filename .= '.pdf';
        }
        $response->setContentDisposition(ResponseHeaderBag::DISPOSITION_ATTACHMENT, $filename);

        return $response;
    }
}
