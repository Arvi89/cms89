<?php

declare(strict_types=1);

namespace App\Identity\UI\Http;

use App\Identity\Application\LocalReturnPath;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\TooManyLoginAttemptsAuthenticationException;
use Symfony\Component\Security\Http\Authentication\AuthenticationUtils;

final class SecurityController extends AbstractController
{
    #[Route('/login', name: 'app_login', methods: ['GET', 'POST'])]
    public function login(AuthenticationUtils $authentication, Request $request): Response
    {
        $error = $authentication->getLastAuthenticationError();

        return $this->render('@identity/login.html.twig', [
            'return_path' => LocalReturnPath::validate($request->query->getString('_target_path'), $request->getBaseUrl()),
            'last_username' => $authentication->getLastUsername(),
            'error' => $error,
            'throttled' => $error instanceof TooManyLoginAttemptsAuthenticationException,
        ]);
    }

    #[Route('/logout', name: 'app_logout', methods: ['POST'])]
    public function logout(): never
    {
        throw new \LogicException('Handled by the security firewall.');
    }
}
