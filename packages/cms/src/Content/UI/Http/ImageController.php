<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\UI\Http;

use Cms89\Cms\Content\Application\ReadImage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\Routing\Attribute\Route;

final class ImageController extends AbstractController
{
    #[Route('/media/images/{id}', name: 'content_image', methods: ['GET'], requirements: ['id' => '[a-f0-9]{64}\.(jpg|png|webp)'], priority: 20)]
    public function __invoke(string $id, ReadImage $read): BinaryFileResponse
    {
        $asset = $read($id, $this->isGranted('ROLE_EDITOR'));
        if (null === $asset) {
            throw $this->createNotFoundException();
        }

        return new BinaryFileResponse($asset->path, headers: [
            'Content-Type' => $asset->mimeType,
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ], public: false);
    }
}
