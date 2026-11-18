<?php

declare(strict_types=1);

namespace App\Publishing\UI\Http;

use App\Publishing\Application\PublicationSources;
use App\Publishing\Contracts\PublicationWorkflow;
use App\Publishing\Domain\PublicationRepository;
use App\Publishing\UI\PreviewLinks;
use App\Site\Contracts\SiteConfiguration;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class PublishingController extends AbstractController
{
    #[Route('/admin/publishing', name: 'admin_publishing', methods: ['GET'])]
    public function index(PublicationRepository $records, PublicationSources $sources, SiteConfiguration $site): Response
    {
        $items = [];
        foreach ($records->all() as $s) {
            $items[] = ['title' => $s->title, 'type' => $s->contentType, 'at' => $s->scheduledAt, 'status' => $s->status, 'error' => $s->error, 'editUrl' => $this->generateUrl($sources->get($s->contentType)->editorRoute(), ['id' => $s->contentId])];
        }

        return $this->render('@publishing/index.html.twig', ['items' => $items, 'timezone' => $site->get()->identity['timezone'] ?? 'UTC'], new Response(headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/admin/publishing/{type}/{id}', name: 'admin_publication', methods: ['GET', 'POST'], requirements: ['type' => 'page|post', 'id' => '[a-f0-9]{32}'], format: 'json')]
    public function manage(string $type, string $id, Request $request, PublicationWorkflow $workflow, PreviewLinks $links, SiteConfiguration $site, #[MapRequestPayload] ?PublishingPayload $payload = null): JsonResponse
    {
        if ($request->isMethod('GET')) {
            return $this->json($links->state($workflow->state($type, $id)), headers: ['Cache-Control' => 'private, no-store']);
        }
        if (!$this->isCsrfTokenValid('page_editor', $request->headers->get('X-CSRF-Token'))) {
            throw $this->createAccessDeniedException('Reload the editor before changing publication settings.');
        }
        if (null === $payload) {
            return $this->json(['message' => 'Choose a publication action.'], 400);
        }
        try {
            match ($payload->action) {
                'schedule' => $workflow->schedule($type, $id, $payload->version, $this->date($payload->at, $site->get()->identity['timezone'] ?? 'UTC')),
                'cancel' => $workflow->cancel($type, $id),
                'share' => $workflow->share($type, $id, $payload->version, $payload->days),
                'revoke' => $workflow->revoke($type, $id),
                default => throw new \DomainException('Choose a supported publication action.'),
            };

            return $this->json($links->state($workflow->state($type, $id)), headers: ['Cache-Control' => 'private, no-store']);
        } catch (\DomainException $e) {
            return $this->json(['message' => $e->getMessage()], 422);
        }
    }

    private function date(string $value, string $timezone): \DateTimeImmutable
    {
        $zone = new \DateTimeZone($timezone);
        $at = \DateTimeImmutable::createFromFormat('!Y-m-d\TH:i', $value, $zone);
        if (false === $at || $at->format('Y-m-d\TH:i') !== $value) {
            throw new \DomainException('Choose a valid date and time in '.$timezone.'.');
        }

        return $at->setTimezone(new \DateTimeZone('UTC'));
    }
}
