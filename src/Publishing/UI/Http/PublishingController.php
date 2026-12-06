<?php

declare(strict_types=1);

namespace App\Publishing\UI\Http;

use App\Publishing\Application\PublicationSources;
use App\Publishing\Contracts\PublicationQueue;
use App\Publishing\Contracts\PublicationWorkflow;
use App\Publishing\Contracts\ScheduleConflict;
use App\Publishing\UI\PreviewLinks;
use App\Shared\Error\UserFacingError;
use App\Site\Contracts\SiteConfiguration;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryParameter;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_EDITOR')]
final class PublishingController extends AbstractController
{
    private const PAGE_SIZE = 20;

    #[Route('/admin/publishing', name: 'admin_publishing', methods: ['GET'])]
    public function index(
        PublicationQueue $queue,
        PublicationSources $sources,
        SiteConfiguration $site,
        #[MapQueryParameter(options: ['min_range' => 1, 'max_range' => 1000000])] int $page = 1,
    ): Response {
        $items = $queue->list(self::PAGE_SIZE + 1, ($page - 1) * self::PAGE_SIZE);
        $hasNext = count($items) > self::PAGE_SIZE;
        $items = array_slice($items, 0, self::PAGE_SIZE);
        foreach ($items as &$item) {
            $item['editorRoute'] = $sources->get($item['type'])->editorRoute();
        }
        unset($item);

        return $this->render('@publishing/index.html.twig', [
            'items' => $items,
            'page' => $page,
            'has_next' => $hasNext,
            'timezone' => $site->get()->identity['timezone'] ?? 'UTC',
        ], new Response(headers: ['Cache-Control' => 'private, no-store']));
    }

    #[Route('/admin/publishing/{type}/{id}', name: 'admin_publication', methods: ['GET', 'POST'], requirements: ['type' => 'page|post', 'id' => '[a-f0-9]{32}'], format: 'json')]
    public function manage(
        string $type,
        string $id,
        Request $request,
        PublicationWorkflow $workflow,
        PreviewLinks $links,
        SiteConfiguration $site,
        #[MapRequestPayload] ?PublishingPayload $payload = null,
    ): JsonResponse {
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
                'schedule' => $workflow->schedule($type, $id, $payload->version, $this->date($payload->at, $site->get()->identity['timezone'] ?? 'UTC'), $payload->scheduleRevision),
                'cancel' => $workflow->cancel($type, $id, $payload->scheduleRevision),
                'share' => $workflow->share($type, $id, $payload->version, $payload->days),
                'revoke' => $workflow->revoke($type, $id),
                default => throw new UserFacingError('Choose a supported publication action.'),
            };

            return $this->json($links->state($workflow->state($type, $id)), headers: ['Cache-Control' => 'private, no-store']);
        } catch (ScheduleConflict $e) {
            return $this->json(['code' => 'schedule_conflict', 'message' => $e->getMessage(), 'schedule' => $e->schedule], Response::HTTP_CONFLICT, headers: ['Cache-Control' => 'private, no-store']);
        } catch (UserFacingError $e) {
            return $this->json(['message' => $e->getMessage()], 422);
        }
    }

    private function date(string $value, string $timezone): \DateTimeImmutable
    {
        $zone = new \DateTimeZone($timezone);
        $at = \DateTimeImmutable::createFromFormat('!Y-m-d\TH:i', $value, $zone);
        if (false === $at || $at->format('Y-m-d\TH:i') !== $value) {
            throw new UserFacingError('Choose a valid date and time in '.$timezone.'.');
        }

        return $at->setTimezone(new \DateTimeZone('UTC'));
    }
}
