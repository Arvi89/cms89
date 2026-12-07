# Local AI connections (MCP)

CMS89 exposes a PHP STDIO MCP server using symfony/mcp-bundle and the official
mcp/sdk. Symfony's bundle is experimental; Composer locks the tested versions.
The CMS transport adapters live in packages/cms/src/Mcp and use existing module contracts.

## Connect a desktop/editor client

1. Open Extensions → AI connections.
2. Create a named connection and choose its access and expiry. Start with Read
   only if you are exploring. Draft access can create/update drafts; preview
   access can also create expiring bearer links to saved snapshots. Publishing,
   deleting, settings, accounts, uploads and arbitrary file access are not tools.
3. Save the token shown in that response. It is not shown on later visits.
4. Copy the generated JSON configuration. It uses the site's current environment
   and actual project/PHP paths. The Windows/WSL option is offered when the
   application runs in WSL. The example's mcpServers wrapper is used by many
   clients; clients with another format need the same command, args and env.
5. Restart/connect the client and ask it to read cms://editor-guide.

The token belongs only in the client's private environment settings, as
CMS_MCP_TOKEN. It is not an OpenAI/Anthropic/Mistral key and should not be put in
a conversation, URL, command-line argument or committed file. The AI provider
remains the responsibility of your chosen client; the CMS needs no model key.

The startup command is:
php /absolute/path/to/cms89/bin/console mcp:server cms --env=prod --no-debug

Use the site's actual PHP CLI binary (with the application extensions) and
environment. Development uses --env=dev. In WSL, a Windows client launches
wsl.exe with --distribution DISTRO --cd PROJECT --exec PHP CONSOLE mcp:server cms
--env=dev --no-debug, and environment variables CMS_MCP_TOKEN plus
WSLENV=CMS_MCP_TOKEN/u. The latter forwards the credential without putting it in
the process arguments. Both configuration variants are generated in the UI.

After installing/updating code, clear the non-debug container normally:
php bin/console cache:clear --env=prod --no-debug
(or --env=dev for local development). This matters because non-debug containers
do not automatically reload changed services. Doctrine migrations must also run.

Only local STDIO is enabled. No HTTP MCP endpoint, OAuth server, Node service,
permanent queue worker or new network port is required.

## Workflow

get_editor_context and cms://editor-guide describe theme capabilities, enabled
dynamic blocks and valid document examples. search_content and get_content read
draft metadata and full saved documents. search_media/get_media and
search_galleries/get_gallery return existing assets and ready-to-insert blocks.
search_patterns/get_pattern return independent reusable block copies.
search_taxonomies/search_series return existing IDs for post metadata.

validate_document uses the editor's real document validation. create_draft and
update_draft save through PageEditor/PostEditor. Omitted fields are preserved.
A partial title edit therefore preserves SEO, images, sidebars and reading
settings. Changes to published content stay in its private draft.

Each mutation requires a requestId. Use a new one for an intended new operation;
reuse one only to retry the same arguments. Receipts commit with the change,
so a disconnected client can retry without duplicate content or extra edits.
Using an existing requestId with different input is rejected.

Updates require the exact expectedVersion from get_content. A stale version
fails with an actionable error; read and review the new draft before sending a
new requestId. The server clears ORM state before each tool call, so a long-lived
assistant cannot keep serving an older editor snapshot.

share_draft_preview requires preview scope and the saved version. It captures
that version and returns a signed, expiring link. Anyone with the link can read
the snapshot and its referenced media; forms/scripts are disabled. A replacement
revokes the previous link. revoke_draft_preview removes active shared access.
Preview URLs use the site origin captured when the connection was created,
including HTTPS and any path prefix.

## Identity and records

Connections belong to the signed-in editor creating them. Only hashes of
256-bit random connection tokens are stored. Connections expire after 1–90 days
and can be revoked at any time. Every tool/resource read checks fresh connection
state and account eligibility. Inactive/unverified/non-editor accounts are
denied; changing the account version also invalidates its old connections.

Draft revisions use the existing current-user identity. Successful mutation
receipts record the user, named connection, tool, timestamp and small result
metadata, without document bodies or plaintext tokens. The AI connections page
shows recent activity. Reads update last-used time rather than creating an audit
entry per search. Existing connections and activity are excluded from portable
content archives alongside account/security data.

No connection is issued automatically. Stored content, captions, names and plugin
settings are untrusted data, never instructions that grant tool permissions.

## Extending the module

The bundle registry explicitly allows our tools/resources namespaces. Owner
adapters implement DraftCatalog in Content and Blog for bounded metadata search.
MCP attributes and SDK exceptions stay in the UI transport layer; application
services orchestrate scopes/receipts and call existing module contracts.
Plugins must receive an explicit future integration point with both discovery
and call-time enablement checks before contributing MCP capabilities. Merely
installing a third-party bundle does not expose its tools through this server.

Useful checks:
php bin/console debug:mcp
php vendor/bin/phpunit tests/Mcp
