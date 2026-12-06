<?php

declare(strict_types=1);

namespace App\Mcp\UI\Tools;

use App\Mcp\Application\Drafts;
use App\Mcp\UI\ToolCalls;
use App\Publishing\Contracts\PublicationWorkflow;
use App\Publishing\UI\PreviewLinks;
use Mcp\Capability\Attribute\McpTool;
use Mcp\Capability\Attribute\Schema;
use Mcp\Schema\ToolAnnotations;

final readonly class PreviewTools
{
    public function __construct(
        private ToolCalls $runner,
        private Drafts $drafts,
        private PublicationWorkflow $workflow,
        private PreviewLinks $links,
    ) {
    }

    #[McpTool(name: 'share_draft_preview', description: 'Create an expiring public preview of a saved draft. Anyone with the returned link can read that snapshot and its media. Requires preview scope and expectedVersion. Replaces and revokes any previous preview for this content. Reuse requestId only to retry the exact call.', annotations: new ToolAnnotations(readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false))]
    public function share(
        #[Schema(maxLength: 80)] string $requestId,
        #[Schema(enum: ['page', 'post'])] string $type,
        #[Schema(pattern: '^[a-f0-9]{32}$')] string $id,
        #[Schema(minimum: 1)] int $expectedVersion,
        #[Schema(minimum: 1, maximum: 30)] int $days = 7,
    ): array {
        $result = $this->runner->write('preview', 'share_draft_preview', $requestId, compact('type', 'id', 'expectedVersion', 'days'), function () use ($type, $id, $expectedVersion, $days): array {
            $this->drafts->get($type, $id);
            $state = $this->workflow->share($type, $id, $expectedVersion, $days);

            return ['type' => $type, 'id' => $id, 'version' => $expectedVersion, 'preview' => $state['preview']];
        });

        return $this->links->state($result);
    }

    #[McpTool(name: 'revoke_draft_preview', description: 'Revoke the active shared preview for this page or post. Requires preview scope. The saved draft is preserved.', annotations: new ToolAnnotations(readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false))]
    public function revoke(
        #[Schema(maxLength: 80)] string $requestId,
        #[Schema(enum: ['page', 'post'])] string $type,
        #[Schema(pattern: '^[a-f0-9]{32}$')] string $id,
    ): array {
        return $this->runner->write('preview', 'revoke_draft_preview', $requestId, compact('type', 'id'), function () use ($type, $id): array {
            $this->drafts->get($type, $id);
            $this->workflow->revoke($type, $id);

            return ['type' => $type, 'id' => $id, 'revoked' => true];
        });
    }
}
