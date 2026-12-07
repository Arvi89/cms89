<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\UI\Http;

use Cms89\Cms\Media\Contracts\ImageVariants;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Media\Contracts\MediaUsageLookup;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\Routing\Attribute\Route;

final class ThumbnailController extends AbstractController
{
    #[Route('/media/images/{id}/sizes/{width}', name: 'media_image_variant', methods: ['GET'], requirements: ['id' => '[a-f0-9]{64}\.(jpg|png|webp)', 'width' => '320|640|1280'], priority: 20)]
    public function __invoke(
        string $id,
        int $width,
        MediaLibrary $library,
        MediaUsageLookup $usage,
        ImageVariants $variants,
    ): BinaryFileResponse {
        $source = $library->binary($id);
        if (null === $source || (!$this->isGranted('ROLE_EDITOR') && !$usage->isPublished($id))) {
            throw $this->createNotFoundException();
        }
        try {
            $file = $variants->get($source, $width);
        } catch (UserFacingError) {
            // Some valid uploads, such as animated WebP, are unsupported by GD.
            // Preserve the already-authorized original instead of breaking the image.
            $file = $source;
        }

        return new BinaryFileResponse($file->path, headers: [
            'Content-Type' => $file->mimeType,
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ], public: false);
    }
}
