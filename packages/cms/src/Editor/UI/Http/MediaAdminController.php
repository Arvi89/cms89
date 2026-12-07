<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class MediaAdminController extends AbstractController
{
    #[Route('/admin/media', name: 'admin_media_index', methods: ['GET'])]
    public function index(MediaConfiguration $media): Response
    {
        return $this->render('@editor/media.html.twig', [
            'media_config' => $media->values(),
        ], new Response(headers: ['Cache-Control' => 'no-store']));
    }
}
