<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\UI\Http;

use Cms89\Cms\Media\Contracts\ImageVariants;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Publishing\Application\PublicationSources;
use Cms89\Cms\Publishing\UI\PreviewLinks;
use Cms89\Cms\Publishing\UI\PreviewMedia;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\ResponseHeaderBag;
use Symfony\Component\Routing\Attribute\Route;

#[InSiteLanguage]
final class DraftPreviewController extends AbstractController
{
    private const HEADERS = ['Cache-Control' => 'private, no-store', 'X-Robots-Tag' => 'noindex, nofollow, noarchive', 'Referrer-Policy' => 'no-referrer', 'X-Content-Type-Options' => 'nosniff'];

    #[Route('/preview/{id}', name: 'public_draft_preview', methods: ['GET'], requirements: ['id' => '[a-f0-9]{32}'], priority: 30)]
    public function view(
        string $id,
        Request $request,
        PreviewLinks $links,
        PreviewMedia $media,
        PublicationSources $sources,
    ): Response {
        $preview = $links->resolve($id, $request);
        if (null === $preview) {
            throw $this->createNotFoundException();
        }
        try {
            $view = $sources->get($preview->contentType)->preview($preview->contentId, $preview->snapshot);
        } catch (UserFacingError) {
            throw $this->createNotFoundException();
        }
        $html = $this->renderView($view['template'], [...$view['values'], 'force_public_layout' => true, 'shared_preview' => true, 'preview_expires' => $preview->expiresAt]);

        return new Response($media->html($preview, $html), headers: [...self::HEADERS, 'Content-Security-Policy' => "script-src 'none'; form-action 'none'; frame-ancestors 'self'"]);
    }

    #[Route('/preview/{id}/media/{asset}/{width}', name: 'public_draft_media', methods: ['GET'], requirements: ['id' => '[a-f0-9]{32}', 'asset' => '[a-f0-9]{64}\.(jpg|png|webp|pdf)', 'width' => '0|320|640|1280'], priority: 30)]
    public function media(
        string $id,
        string $asset,
        int $width,
        Request $request,
        PreviewLinks $links,
        PreviewMedia $scope,
        MediaLibrary $library,
        ImageVariants $variants,
    ): BinaryFileResponse {
        $preview = $links->resolve($id, $request);
        if (null === $preview || !in_array($asset, $scope->ids($preview), true)) {
            throw $this->createNotFoundException();
        }
        $file = $library->binary($asset);
        if (null === $file || ($width > 0 && str_ends_with($asset, '.pdf'))) {
            throw $this->createNotFoundException();
        }
        if ($width > 0) {
            try {
                $file = $variants->get($file, $width);
            } catch (UserFacingError) {
            }
        }
        $response = new BinaryFileResponse($file->path, headers: [...self::HEADERS, 'Content-Type' => $file->mimeType], public: false);
        if (str_ends_with($asset, '.pdf')) {
            $response->setContentDisposition(ResponseHeaderBag::DISPOSITION_ATTACHMENT, $file->filename ?: 'document.pdf');
        }

        return $response;
    }
}
