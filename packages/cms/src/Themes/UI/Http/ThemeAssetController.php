<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Http;

use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Cms89\Cms\Themes\Contracts\ThemeMissing;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

final class ThemeAssetController extends AbstractController
{
    #[Route('/themes/{id}/{fingerprint}/{path}', name: 'theme_asset', methods: ['GET'], requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*', 'fingerprint' => '[a-f0-9]{16,64}', 'path' => '.+'], priority: 20)]
    public function asset(
        string $id,
        string $fingerprint,
        string $path,
        ThemeCatalog $themes,
        Request $request,
    ): BinaryFileResponse {
        try {
            $theme = $themes->get($id);
        } catch (ThemeMissing|ThemeInvalid) {
            throw $this->createNotFoundException();
        }
        if (!hash_equals($theme->fingerprint, $fingerprint)
            || !preg_match('#^(?:assets/[a-zA-Z0-9][a-zA-Z0-9._/-]*|screenshot\.(?:png|jpg|webp))$#D', $path)
            || str_contains($path, '..') || str_contains($path, '//')) {
            throw $this->createNotFoundException();
        }
        $mime = match (strtolower(pathinfo($path, PATHINFO_EXTENSION))) {
            'css' => 'text/css; charset=UTF-8', 'png' => 'image/png',
            'jpg', 'jpeg' => 'image/jpeg', 'webp' => 'image/webp', 'avif' => 'image/avif', 'woff2' => 'font/woff2',
            default => null,
        };
        $root = realpath($theme->directory);
        $file = realpath($theme->directory.'/'.$path);
        if (null === $mime || false === $root || false === $file || !is_file($file) || !str_starts_with($file, $root.DIRECTORY_SEPARATOR)) {
            throw $this->createNotFoundException();
        }
        $response = new BinaryFileResponse($file, headers: ['Content-Type' => $mime, 'X-Content-Type-Options' => 'nosniff', 'Access-Control-Allow-Origin' => '*']);
        $response->setPublic()->setMaxAge(31536000)->setImmutable();
        $response->setAutoEtag();
        $response->isNotModified($request);

        return $response;
    }
}
