<?php

declare(strict_types=1);

namespace App\Publishing\UI;

use App\Publishing\Domain\DraftPreview;
use App\Publishing\Domain\PublicationRepository;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\UriSigner;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class PreviewLinks
{
    public function __construct(
        private UriSigner $signer,
        private UrlGeneratorInterface $urls,
        private PublicationRepository $records,
        private ClockInterface $clock,
    ) {
    }

    public function url(string $id, \DateTimeImmutable $expires): string
    {
        return $this->signer->sign($this->urls->generate('public_draft_preview', ['id' => $id], UrlGeneratorInterface::ABSOLUTE_URL), $expires);
    }

    public function media(DraftPreview $preview, string $asset, int $width = 0): string
    {
        return $this->signer->sign($this->urls->generate('public_draft_media', ['id' => $preview->id, 'asset' => $asset, 'width' => $width], UrlGeneratorInterface::ABSOLUTE_URL), $preview->expiresAt);
    }

    public function resolve(string $id, Request $request): ?DraftPreview
    {
        if (!$this->signer->checkRequest($request)) {
            return null;
        }
        $preview = $this->records->previewById($id);

        return null !== $preview && $preview->expiresAt > $this->clock->now() ? $preview : null;
    }

    public function state(array $state): array
    {
        if (null !== $state['preview']) {
            $state['preview']['url'] = $this->url($state['preview']['id'], new \DateTimeImmutable($state['preview']['expiresAt']));
        }

        return $state;
    }
}
