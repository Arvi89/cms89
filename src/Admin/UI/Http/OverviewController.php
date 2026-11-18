<?php

declare(strict_types=1);

namespace App\Admin\UI\Http;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class OverviewController extends AbstractController
{
    #[Route('/admin', name: 'admin_home', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('admin/overview.html.twig', [], new Response(headers: ['Cache-Control' => 'private, no-store']));
    }
}
