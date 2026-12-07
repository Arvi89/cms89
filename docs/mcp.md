# Local AI connections (MCP)

CMS89 exposes a PHP STDIO MCP server using symfony/mcp-bundle and the official
mcp/sdk. Symfony's bundle is experimental; Composer locks the tested versions.
The CMS transport adapters live in packages/cms/src/Mcp and use existing module contracts.

## Connect a desktop/editor client

1. Open Extensions → AI connections.
2. Create a named connection and choose its access and expiry (one day to one
   year). Start with Read only if you are exploring. Draft access can create and
   update drafts; preview access can also create expiring links to saved
   drafts. Publishing, deleting, settings, accounts, uploads and file access are
   not tools.
3. Open your client under **Connect your client** and copy its setup. It already
   contains the new token, this site's PHP and project paths, and its
   environment. There are setups for Claude Desktop, Claude Code (a
   `claude mcp add` command), Cursor, VS Code, and a generic JSON for other
   clients. The token is not shown again after you leave the page.
4. Restart or reconnect the client and ask it to read cms://editor-guide.

The token belongs only in the client's private settings, as CMS_MCP_TOKEN. It is
not an OpenAI/Anthropic/Mistral key and should not be put in a conversation, URL
or committed file. The Claude Code command contains it, so it also lands in
your shell history. The AI provider remains the responsibility of your chosen
client; the CMS needs no model key.

The startup command is:
php /absolute/path/to/cms89/bin/console mcp:server cms --env=prod --no-debug

Use the site's actual PHP CLI binary (with the application extensions) and
environment. Development uses --env=dev. In WSL, a Windows client launches
wsl.exe with --distribution DISTRO --cd PROJECT --exec PHP CONSOLE mcp:server cms
--env=dev --no-debug, and environment variables CMS_MCP_TOKEN plus
WSLENV=CMS_MCP_TOKEN/u. The latter forwards the credential without putting it in
the process arguments. When the site runs in WSL, the setups for Claude Desktop,
Cursor and VS Code use that form; Other clients shows the direct command.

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

search_content searches pages and posts together unless type is given. Results,
get_content, create_draft and update_draft include editUrl, the admin editor
link for a person to review the draft.

validate_document uses the editor's real document validation, and names the
block to fix when it fails. A document's "version" and "type" can be left out.
create_draft and update_draft save through PageEditor/PostEditor. create_draft
makes the slug from the title when none is given, numbered if it is taken.
Omitted fields are preserved, so a partial title edit keeps SEO, images, sidebars
and reading settings. Changes to published content stay in its private draft.

Write tools accept an optional requestId. With one, a retry of the same call
returns the first result instead of saving twice: receipts commit with the
change, so a disconnected client can retry safely. Use a new one for each
intended change; reusing one with different input is rejected. Without one,
each call simply runs.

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
256-bit random connection tokens are stored. Connections expire after one day to
one year and can be revoked at any time. Every tool/resource read checks fresh connection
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
