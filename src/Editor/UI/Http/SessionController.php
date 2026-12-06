<?php

declare(strict_types=1);

namespace App\Editor\UI\Http;

use App\Identity\Contracts\CurrentIdentity;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Csrf\CsrfTokenManagerInterface;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class SessionController extends AbstractController
{
    public function __construct(
        private readonly CsrfTokenManagerInterface $csrf,
        private readonly CurrentIdentity $identity,
    ) {
    }

    #[Route('/admin/editor/session', name: 'admin_editor_session', methods: ['GET'], format: 'json')]
    public function __invoke(): JsonResponse
    {
        return $this->json([
            'csrf' => $this->csrf->getToken('page_editor')->getValue(),
            'accountId' => $this->identity->id(),
        ], headers: ['Cache-Control' => 'private, no-store']);
    }
}
