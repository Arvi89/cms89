# CMS89

A Symfony 8.1 CMS built as a modular monolith, with a Svelte 5 + Tiptap writing
editor. The application runs on PHP; Node is needed only to change/build the
editor source. The compiled editor assets are included under `public/editor/`.

## Run locally (PHP only)

Requires PHP 8.4+ with ctype, iconv, mbstring, fileinfo, XML/DOM, PDO SQLite, and Composer.
This workspace pins Symfony CLI to PHP 8.4 in `.php-version`.

From the project directory in WSL:

```sh
php8.4 /usr/local/bin/composer install
php8.4 bin/console doctrine:migrations:migrate --no-interaction
php8.4 bin/console app:admin:create you@example.com
symfony server:start
```

The administrator command prompts for a hidden password and confirmation. Password
whitespace is preserved; terminals that cannot hide input are rejected. Sign-in
is limited to five failed attempts per username/IP per minute, with an additional
IP-wide limit.
Visit `/login`, then `/admin/pages`. Create page opens the block editor.
A plain-text fallback is available for existing pages from the page library;
saving through that fallback deliberately replaces rich formatting with paragraphs.

SQLite is the development default. Database files, sessions, and local backups
live under `var/` and are ignored by Git. No default account is seeded.

Sign-ins use a CMS89-specific browser-session cookie and native file storage in
`var/sessions/<environment>/`, outside the disposable cache and the shared system
session directory. Idle session data is retained for eight hours, with PHP's
native cleanup enabled for this directory. Cookie security remains HTTPS-aware,
HttpOnly and SameSite=Lax; ordinary cache rebuilds do not affect session files.

The optional, unchecked "Remember me" checkbox adds a separate signed cookie for
30 days, restoring sign-in after a browser restart or session expiry. It is
HTTPS-aware, HttpOnly and SameSite=Lax. Signing out clears it in that browser.
Account changes (including passwords, permissions and profile updates) invalidate
previous remember-me cookies using the existing account version, without a new
token table. Leaving the checkbox unchecked keeps sign-in session-only.

Use a unique production APP_SECRET and production database URL through environment
variables or Symfony secrets. The committed secret is a local development default.

## Writing and publishing

- Paragraphs, headings, bullet/numbered lists, quotes, code blocks, and dividers.
- Tables with header cells and local row/column handles and insert/delete controls.
- Callouts with info, tip, warning, and success styles and content-preserving conversions.
- Nested checklists with persisted completion states; public checkboxes are read-only.
- Bold, italic, underline, strike, inline code, superscript/subscript, and validated links.
- Text colors, highlight palettes, and clear formatting.
- Find/replace with match case, Unicode word matching, match navigation, and undoable replacement.
- Uploaded image blocks with alternative text, captions, presets, drag sizing, rotation, flips, and alignment.
- Slash commands, selection formatting, undo/redo, and keyboard shortcuts.
- Drag-and-drop blocks, block conversions, duplicate/delete, and undoable table cell merging.
- Document outline, focus mode, word count, and read time.
- Serialized autosaves after a short pause; Ctrl/Command+S also saves explicitly.
- Browser-local recovery and JSON download when a save fails.
- Authenticated, server-rendered desktop/mobile preview using the public theme.

Saving changes **only the draft**. Publish/Update live page copies the draft's
title, URL, display preferences, and structured document into the public snapshot. The previous URL and
published content remain live while you edit, including after changing the draft
URL. Publishing switches to the new URL and preserves previous links with an automatic redirect to the latest published address.
Unpublish removes the public snapshot while keeping the draft.

The document format is versioned JSON. The server validates allowed nodes, marks,
nesting, size, and link protocols; Twig renders text with escaping. Preview runs
inside a sandboxed iframe and is never a public preview link.

The sticky top toolbar contains text styles, inline formatting, color/highlight palettes,
links, undo/redo, and Find and replace. Superscript/subscript and clear formatting are
under More text formatting in both the toolbar and selected-text popup. Ctrl/Command+F opens page-content search while writing;
Enter/Shift+Enter moves between matches. Search skips captions, alternative text,
and the page title. Replace all is a single undo step and preserves the first
character's formatting. Searches are literal, and more than 5,000 matches require
a more specific query before replacing.
Editor surfaces share action definitions, names, and behavior but serve different tasks:

- The two-row top toolbar groups text formatting, headings, lists/quotes/callouts,
  alignment, image/table/divider insertion, special characters, search, and settings.
- Selecting text opens only inline formatting: bold/italic/underline/strike/code,
  links, text color/highlights, plus More text formatting for super/subscript,
  clearing styles, and case changes. No insertion, page, table, or alignment actions.
- Typing /, Ctrl/Command+/, and the block plus open only block types: text,
  headings, lists, checklist, image, table, callout, quote, code block, and divider.
  Type /h4, /image, or /callout to narrow the list. Inline /bold and /highlight
  are deliberately absent; those belong to the toolbar or text selection.
- Block settings, conversions, duplication/deletion, and table row/column/cell
  operations stay beside their relevant blocks. Publish/Unpublish stay explicit.

Special characters and emoji have a separate toolbar picker (Omega). Case conversion
uses selected text or the current text block, preserving inline formatting. Alignment
supports paragraphs/headings in lists, callouts, and table cells. The block/symbol
pickers remember and map the original cursor/selection when their search fields take
focus. Cancelling a link or image dialog leaves uncommitted slash text intact.

Block controls appear beside each block on hover or keyboard focus. The plus button
adds a block below and opens the same list used by `/`; the grip opens settings for
that block, including Turn into, duplicate, delete, and callout style. Touch layouts keep
the handles visible. Actions target the hovered block independently of the text cursor.

Drag the six-dot grip to reorder a whole block, including a table or nested list.
A blue insertion line shows the destination; the page scrolls near the viewport
edges. Escape cancels and Undo restores the previous order. With the grip focused,
press Space to pick up, Up/Down to choose a position, and Space/Enter to drop.
Screen readers receive position announcements. Clicking the grip still opens settings.
Turn into converts text, headings, lists, quotes, and callouts while preserving
inline formatting. Conversions that would flatten complex nested content are unavailable.

Type /table, /callout, /checklist, or /image while writing. A table's bottom and right
edge controls append rows and columns. Hover a cell to reveal its row handle at the
left and column handle above; these select the entire row/column and open local
insert, heading, and delete actions. Drag a column border to adjust its width;
the resize guide appears only during the drag. Widths persist in drafts, previews,
and published pages. Tab/Shift+Tab moves between table cells. Block and table
operations can be undone. Controls are editor UI and never enter stored documents.
Tables scroll within the page on narrow screens; the schema accepts rectangular
grids, including pasted cell spans, up to 100 rows, 20 columns, and 1,000 grid cells.
Each cell also has a small local menu (or right-click the cell) for merging selected
cells, merging with the cell to the right/below, and splitting merged cells. Merges
retain all cell text and saved column widths. Splitting keeps the combined text in
the first resulting cell. These actions support Undo and persist through publication.

Use /image or the block plus menu to upload a JPEG, PNG, or WebP (up to 2 MB
and 20 megapixels). The image settings dialog
adds alternative text, a caption, and a display size. Click its block grip and
Image details to edit those values or replace the file. Images move and duplicate
like other blocks. Inserting from inside a list or table adds a root image after
that entire block. External image URLs, SVG, arbitrary HTML, and arbitrary embed providers are not accepted. YouTube and Vimeo use the dedicated Video block.

Select or hover an image to reveal placement controls. Drag its side handles to
resize without changing the aspect ratio; Escape cancels the gesture. Focus a
resize handle and use Left/Right for 1% steps, Shift+Left/Right for 10%, or
Home/End for 10%/100%. The image toolbar rotates left/right in 90-degree steps,
flips horizontally/vertically, and resets adjustments. Each committed gesture is
one Undo step. Image details offers a width slider and exact percentage plus
orientation/alignment controls with a live preview. Presets clear custom width;
Reset adjustments restores full content width and the original orientation.

Adjustments apply to this placement only. The shared library original and other
uses keep their images. Captions stay upright. Widths are responsive percentages
(10–100%); rotation swaps the frame ratio correctly. Intrinsic dimensions are
captured when adjusting a legacy image; images need known dimensions for 90/270
degree turns. Draft saves, previews, publication, and clipboard markup retain
these settings. This version does not crop or resample/export image files.

Uploads are saved in the reusable site media library before insertion. **All media**
is the default in the Media workspace; image, PDF, and video pickers narrow the
library to the relevant type. Search display names and original filenames, switch
between a remembered grid or list, and sort by date, name or file size. Filter by
media type, **Unused**, **Used in live content**, or **Archived**; editor pickers also offer
**Used in this page/post** for saved draft and live uses. An image in a saved
gallery counts as used even if that gallery has not been published.

Uploading does not ask for a destination. Choose or drop files to upload them,
including up to twenty files in one batch. Each file has its own result; retry
continues unfinished uploads without duplicating successes, including a response
lost after the server saved a file. Stop interrupts the current request and pauses
the queue. Results stay visible: review an uploaded file or continue to its details
before inserting it. The continuation action resets usage/sort filters so new
uploads are visible. Choosing a replacement batch, closing, or leaving with
unfinished uploads requires an explicit choice; saved files always remain in the
library. **Collections** are optional virtual organization: create or rename one from the library, move an
asset there afterward, or upload while explicitly browsing that collection.
Moving an asset never changes its URL or existing placements. Existing folders
remain the same collections; no assets are moved during the upgrade.

Use **/file** for a PDF download card (up to 10 MB), with a readable link title and
file size. Use **/video** to paste a YouTube or Vimeo link, or paste a supported
video URL on an empty paragraph to open the same media dialog. Saving a video
link creates one reusable library entry; tracking links and alternative provider
URL forms normalize to the same record. Vimeo unlisted hashes are retained.
Other providers and arbitrary iframe HTML are rejected. Remote links are parsed
locally; the server does not fetch remote embed HTML or require provider API keys.

The editor uses lightweight video placeholders. In the library, **Preview video**
loads only the selected player. Public pages use responsive, lazy-loaded provider
players without autoplay. A provider's own embedding/privacy settings still apply.
File and video blocks support the same insertion menus, hover settings, drag
reordering, duplication, clipboard, Undo, preview, and publication as other blocks.
PDF link titles and video titles/captions belong to each placement.

Collections and media are shared among this site's editors and administrators.
This is a single-site application; future private-library policies can use the
existing scope boundary. The Media module owns assets, storage, and usage-provider
contracts independently of Content and Blog. Pages, posts, patterns, and custom
theme-area content participate in usage tracking and publication visibility.
Featured and social-image pickers remain image-only.

Binary files are outside the web root: images in var/images_<environment>, PDFs
in var/files_<environment>, and metadata in media_assets/media_folders. Back up
both directories with the database. External videos store their canonical URL
and provider, not a downloaded copy. Existing image URLs and metadata are retained.
The idempotent legacy-image importer remains available:
php8.4 bin/console app:media:import-existing

Uploaded files stay private until a live page, post, or theme area references them.
Public access remains while any published use exists, then is revoked after the
last use is unpublished or replaced. PDF responses use attachment filenames,
the PDF MIME type, nosniff, and no-store, matching the image publication rules.
Saving a pattern or content draft does not make its files public. Replacing one
placement does not change other uses, and no destructive overwrite/delete action
is exposed. Unused files remain available in the library.

The project's php.ini gives Symfony CLI uploads 10 MB per file and 12 MB per
request; production PHP/FPM and the web server must allow those sizes too.
Image validation remains 2 MB and 20 megapixels. The additive media migration
keeps existing records, collections, URLs, and references; apply migrations before
serving the updated application.

Each editor save and publication request carries its expected version. Fallback
forms and page-list actions also reject stale versions. Concurrent
changes return 409 instead of overwriting newer work. Conflicts stop autosave and
offer a local copy/reload path. Browser recovery is per account/page on that browser;
it is a recovery copy, not a server revision history or a multi-user merge system.
On shared devices, use separate browser profiles for private content. Unsupported
storage and failed saves are shown explicitly; keep the tab open or download a copy.

Existing plain-text pages are converted to paragraph documents when read. The
snapshot migration backfills already-published titles, URLs, and text. The development
database backup made before this change is `var/data_dev.before-block-editor.db`.

## Module boundaries

- **Identity** owns visitor and staff accounts, roles, activation, password hashing, and authentication.
- **Blog** owns posts, excerpts, publication snapshots, moderated comments, its archive presentation, and post media/menu providers.
- **Content** owns document validation, page drafts, persistence, publishing, and public rendering.
- **Editor** owns the editing HTTP interface and Svelte UI.
- **Media** owns reusable images, PDF documents, external video records, optional collections, private file storage, and usage-provider contracts.
- **Site** owns homepage selection, explicit nested navigation and extensible destination contracts.
- **Content Contracts** expose immutable editor views and the PageEditor interface.
  The Editor CMS adapter consumes public module contracts and Symfony, never
  Content entities or repositories. Its session adapter uses Identity's
  CurrentIdentity contract to keep upload recovery tied to the original account;
  the reusable JavaScript editor remains independent of CMS identity services.

Within Content, Domain is framework-independent PHP; Application implements use
cases/contracts; Infrastructure implements persistence; UI adapts forms and HTTP.
Doctrine XML mappings live in each module's Infrastructure directory. There are no
cross-module ORM relations. Deptrac enforces the PHP boundaries.

Content exposes DocumentFormat for document normalization, plain text, and image IDs.
Blog depends on that contract, so it uses the same safe document format without
importing Content entities or duplicating the schema. Blog maintains its own
transactional draft/published media index. No cross-module ORM relations are added.

The reusable frontend source is in [frontend/editor](frontend/editor/README.md):
core schema/commands, Svelte components, scoped styles, and its public entry points.
Import index.js for the component or mountEditor; import headless.js for the document
engine and commands without a Svelte or stylesheet import. Imports never discover
DOM targets, make CMS requests, or save documents.

The CMS adapter lives in frontend/cms: PageEditor owns drafts, recovery, publication
and page settings; MediaLibrary uses its injected media-client; main.js is the only
entry that discovers Symfony-rendered mounting targets. Pages and media can therefore
share the reusable writing module without coupling it to routes or storage.

Schema validation is Content/Domain/Document.php; server rendering is
templates/document.html.twig. The library's styles/document.css is copied to
public/document.css during the build for matching editor/preview/site rendering.
Adding a block requires updating the schema, validator and renderer deliberately,
plus tests. Images use an injected source policy; the CMS keeps its strict local
media-library policy. Arbitrary embeds are not accepted.

## Plugins

**Extensions → Plugins** manages installed Composer/Symfony bundle plugins.
Enable **Contact form**, configure its shared text, then type **/contact** in the
editor to insert its block. Its standalone form is at **/forms/contact**; messages
are saved in an administrator-only inbox without requiring SMTP. Signed-in users'
username and email are prefilled from their account and cannot be changed in the form
or replaced through a forged submission. Guests enter their own details.

Disabling preserves settings, submissions and existing document blocks. Public
forms stop accepting messages, while administrators retain the settings and
inbox. Re-enabling restores the feature. Packages remain installed; there is no
uninstall or data-deletion UI.

See [Plugin API and workflow](src/Plugins/README.md) for deployment, developer
contracts, theme styling and lifecycle rules.

## Public events and AI comment moderation

Public lifecycle events cover page/post publication, unpublication and deletion,
media creation and collection moves, account creation/update/verification, and
comment submission/moderation. Events contain immutable IDs and public metadata;
they run after a successful flush inside the owning transaction. Use them to
enqueue background work, then perform external calls after commit. See the
[event catalog and listener examples](src/Plugins/EVENTS.md).

**Comments → Comment settings** chooses administrator approval (the default) or
immediate publication. This setting works independently of plugins.

Enable **AI comment moderation** in **Extensions → Plugins**, open Settings,
choose OpenAI, Anthropic or Mistral, and save a model, API key, moderation
rules and processing mode. **Test saved connection** sends one short test classification to the
selected provider; normal provider charges may apply. Public comment text is
sent for checking; account emails and other private account fields are excluded.

The default action only flags concerns. **Hold flagged comments** can return a
published comment to Pending. With background processing, immediate publication
can expose a comment before its check finishes. Pending comments are never
automatically approved. Provider failures remain visible as failed checks and
can be retried by an administrator.

**Run checks** offers two modes:

- **In the background (worker)** is the default. Submission returns promptly;
  a PHP worker processes the database queue and retries failed provider calls
  twice.
- **During the request (no worker)** works on hosting without workers or scheduled
  tasks. It saves the comment first, then checks it before returning the HTTP
  response. Submission and manual retries wait for the provider, up to 25 seconds
  per check. Failures keep the saved comment and assessment; retry manually from
  AI reviews. An interrupted request may leave a queued or checking assessment
  that can be retried there too.

Changing modes affects fresh checks. Retry an existing assessment to use the new
mode; queued background messages remain safe and cannot apply outdated results.

Review states and reasons appear beside comments, with a dedicated **AI reviews**
queue for flagged, failed and other assessments. Dismissing a flag does not
publish a held comment. Newer human decisions, dismissals, settings changes and
plugin disable operations prevent stale jobs from applying automatic actions.
Disabling preserves settings, keys, comments and assessment history.

For background processing, run the PHP worker alongside the web application:

~~~sh
symfony console messenger:consume ai_moderation --time-limit=3600 --memory-limit=128M
~~~

For production, supervise this command and restart workers after deployment.
A scheduled short worker is also supported using --time-limit=60. The Doctrine
queue shares the comment transaction, so a failed submission cannot leave an AI
job for a comment that was rolled back. Queue tables are created through the
application migration, never on the first public request. Request processing runs
after the transaction commits and the session is saved; it performs no provider
calls inside transactional event listeners and needs no queue worker.

API keys use Symfony's encrypted SodiumVault under
var/plugin-secrets/<environment>/ai-moderation, outside public assets and the
database. Back up this private directory separately from database backups and
retain its restrictive permissions. Keys never appear in plugin JSON settings;
credential POSTs and outbound provider calls are excluded from profiler traces.
No real API key is included in the repository.

## Checks

```sh
php8.4 /usr/local/bin/composer check
```

Runs PHPUnit, Deptrac, PHPStan (level 5), Symfony code style, configuration/template
linting, container validation, and Doctrine schema validation. Run PHPStan alone with
`php8.4 /usr/local/bin/composer analyse`; it warms the development container first.
Functional tests share the disposable `var/data_test.db` database through
tests/Support/TestDatabase.php, which verifies its resolved project path before
resetting it. Run PHP suites serially; separate PHP test processes must not reset
that same database concurrently. Migration and overlapping-writer tests use
isolated temporary SQLite databases. Migration coverage includes fresh installs,
legacy snapshot preservation, and indexed draft/published media references.
Credential storage is also checked with PHP opcode caching enabled, protecting
immediate key replacement/removal even when timestamp validation is disabled.

Keep tests at the boundary they protect:

- HTTP tests exercise routes, forms, permissions, publication and rendered output.
- Service/domain tests cover independent rules, malformed input and state changes.
- Headless editor tests cover serialization and commands; mounted Svelte tests
  cover focus, selection, recovery and other browser interactions.
- The editor dependency check enforces the reusable-library boundary. CSS cascade
  checks protect concrete styling regressions; Happy DOM does not verify pixels.

Mounted Svelte suites reuse frontend/tests/helpers/svelte.js for compilation,
temporary bundles and DOM-global cleanup. Keep CMS workflow tests in the CMS
suites instead of duplicating them in the reusable editor's API suite. Prefer
named data-provider cases to manual exception loops or unconditional assertions.

## Develop the editor (Node only at build time)

```sh
npm ci
npm run check
npm test
npm run build
```

The build outputs self-contained JavaScript/CSS to `public/editor/`. Keep those
generated assets and `package-lock.json` in version control alongside source changes.
The editor URLs include a content-derived asset version. No Vite server, Node
runtime, CDN, or frontend dependency installation is required to run/deploy the CMS.
Composer installation does not invoke npm.

The JS tests exercise dependency boundaries, two mounted editor instances, CMS integration,\nsave serialization, in-flight edits, failed saves, conflicts,
table commands, nested block round-trips, and undoable block operations. HTTP tests
exercise rich block validation, safe rendering, preview, and draft/public snapshots.
Browser checks cover slash commands, rich editing, autosave, publishing, previews,
and recovery after closing/reopening a tab during a failed save.

## Future work

Scheduled publication, per-author permissions, collaborative editing, additional
media formats and optional cleanup policies remain future improvements. Current
site-wide editorial access is shared by administrators and editors.

## Media workspace and image placement

Open **Media** in the admin sidebar to browse images, PDFs, and video links,
upload without creating a page, organize optional collections, and see saved uses.
The manager and editor picker share the same library UI and APIs.

Select a file to edit its library name and default alternative text/caption.
Names help organize the library; original filenames and URLs stay unchanged.
Defaults apply to new insertions, while existing page/post/gallery text remains
independent. Details show saved usages and whether the file is currently public.
Copying a private file link does not make it public.

In **Files**, choose **Select** for bulk collection changes, archive/restore, or
**Create gallery** from up to twenty selected images. **Select visible** selects
only the items currently loaded. Archive hides files from new choices and keeps
their existing embeds, URLs and metadata intact; switch to **Archived** to restore
them. There is no permanent file deletion in this screen. Concurrent library
changes return a conflict instead of overwriting another editor's work.

Select or hover an editor image for left/center/right alignment controls.
Alignment is visible when the image is narrower than the content area. Choose
**Add caption**, or click an existing caption, to edit it below the image. Save
the caption, click outside to apply, or use Ctrl/Command+Enter; Escape cancels.
Caption changes support Undo. Captions, alternative text, size, and alignment
belong to each placement, so reusing an image keeps each page's context independent.

## Emoji while writing

Type a colon in page content to open native emoji suggestions. Continue with a
shortcode or keyword such as :smile, :thumbsup, :rocket or :party. Use Up/Down
and Enter/Tab, or click a suggestion. Escape keeps the typed text. Completing
an exact shortcode such as :rocket: also inserts its emoji; Undo restores the
literal shortcode. Inline formatting is preserved. The completion works inside
headings, lists, callouts and table cells, and stays inactive in code and links.

Emoji are saved as normal Unicode text, so previews and published pages need no
emoji service, image assets, or JavaScript. The native appearance depends on the
reader's operating system/font. Names, aliases and keywords are bundled from
the MIT-licensed Emoji Mart dataset; the data's license is retained in
frontend/editor/core/emoji-data.js. To refresh the committed compact catalog after
updating the development dependency, run:
node frontend/editor/core/generate-emoji-data.mjs

## Development profiler

Symfony's profiler and debug toolbar are installed as development dependencies
through Flex. In dev, HTML responses display the toolbar and /_profiler lists
captured requests. JSON responses carry X-Debug-Token/X-Debug-Token-Link headers
instead of a visible toolbar. Production does not register WebProfilerBundle.
Test collection is disabled by default; HTTP tests can opt in with enableProfiler().

## Homepage and navigation

Open **Navigation** in the admin sidebar to choose a published page for the
homepage and edit the primary menu. Homepage content uses the same editor,
autosave, draft, preview and explicit publication as any other page. The public
root renders its live snapshot. If no published homepage is available, visitors
see a holding page; the site never automatically lists all created pages.

Menu structure is independent of page hierarchy. Add page references, custom
HTTP(S)/local/section links, and headings that open submenus. Change labels,
drag to reorder or use the arrows, and select a parent for up to three levels.
The menu is limited to 100 items. **Save navigation** applies the homepage and
menu together, using an expected version to prevent concurrent overwrites.
Unsaved edits stay in the screen on errors and can be downloaded after a conflict.

Page references use stable IDs. Draft title/slug edits do not affect live links;
publishing updates the resolved URL. The selected homepage links to the site
root. Its existing slug temporarily redirects there with no-store, so changing
the homepage never leaves a permanent browser redirect behind. Unpublished or
deleted destinations and their submenu branches are hidden; empty headings are
hidden too. Keeping a page in the library does not add it to the menu.

The Site module owns versioned settings, menu validation and target-provider
contracts, with no cross-module ORM relations. Content supplies a tagged
NavigationTargetProvider. The Blog provider supplies its archive and post destinations to the same picker
without changing the menu schema. Only
published pages can be selected as the homepage in this version.

Public navigation is server-rendered. Native disclosure controls support keyboard
and touch submenus even when JavaScript is disabled. A small standalone enhancement
loads only when a public menu has submenus, adding outside-click/Escape dismissal,
focus handling and sibling-panel closing. It loads no editor framework. A parent
page remains accessible through its submenu's Overview link. Deeper levels expand
inside the same panel. The builder's Svelte code stays in the admin bundle.


## Page title and date display

In the block editor, open **Page settings → Display**. **Show page title** and
**Show publication date** are independent per-page choices, including the homepage.
Turning both off removes the generated article header completely. The internal
title remains available for finding the page, menu destination labels, and the
browser tab; name a homepage “Home” even when its title is hidden.

The switches follow the same draft/publish workflow as content, including
autosave, local recovery, preview, and conflict protection. Save a draft and
**Publish / Update live page** to apply them publicly. Existing page titles/date
visibility are preserved by the migration; the selected homepage keeps its
previously hidden date. The plain-text fallback exposes the same choices.

## User management

Administrators can open **Users** in the sidebar to add accounts and edit an
username, name, email address, role, password, or active status. New accounts default to User (a regular visitor).
Passwords must match, contain at least 12 characters, and fit within 72 bytes.
Leave both password fields blank on edit to keep the existing password.

- **User:** sign in to the public site; no admin or private media access.
- **Editor:** manage and publish pages and posts, upload and organize shared media.
- **Administrator:** editor permissions plus homepage/navigation and users.

Deactivating an account stops sign-ins and revokes its sessions, while retaining
its pages and media. Changing an account's email, role, password, or status also
invalidates its existing sessions on their next request. Updating your own
account asks you to sign in again. Self-deactivation and removing your own
Administrator role are blocked. Versioned account edits reject stale submissions;
a Symfony Lock serializes permission updates and refreshes the acting administrator
to prevent overlapping admins from removing each other's final access.

Existing account roles and activation state are preserved during upgrade.
Administrators can create accounts with an initial password, and optionally open
verified registration in **Account settings**. Password reset is available;
invitation emails and finer permissions remain future features. The default lock store is local to this single-host app;
configure a shared Symfony Lock store before deploying multiple application hosts.


## Blog

Open **Posts → Write a post** to use the same rich editor as pages. Posts support
autosave, local recovery, preview, reusable media, title/date display preferences,
an optional excerpt (up to 500 characters), approved public comments, and explicit publication. Leaving the
excerpt empty generates a short summary from the published body. Page and post
recovery keys are separate. Draft changes to titles, URLs, excerpts, documents,
and display settings stay private until **Publish / Update live post**.

The public archive is **/blog**, with 10 live posts per page, newest publication
first. Individual posts use **/blog/{slug}**. Empty archives have a neutral holding
state. Public views are server-rendered and do not load the editor bundle.
Publishing preserves the original publication date; unpublishing removes the post
from the archive, its URL, and menu destinations. Deleting requires confirmation,
CSRF protection, and the current version. Stale changes return 409.

In **Navigation**, add the **Blog** destination to your menu, or choose a specific
post. The blog is not inserted into the menu automatically. Existing homepage and
page menu choices stay intact. The root page slug **blog** is now reserved for the
archive; post slugs have their own namespace below it.

Media shares the site library and optional collections. **Used in this post** filters
the picker to saved post usages; the Media manager links usages back to pages or
posts. Image access follows published references across both modules, so removing
one reference keeps an image public when another published page/post still uses it.

Regular **Users** sign in to the public homepage when sign-in began from a protected
admin URL. Signing in from a post’s comment section returns to that public post. They can sign out from the public header and cannot
enter the workspace, edit posts/pages, or browse unpublished media. Staff retain
their workspace sign-in flow. Administrators can create accounts, or enable verified public registration in
**Account settings**. Categories/tags and RSS are available for the blog.


## Editable Blog page and homepage

The migration creates a published **Blog** page with the archive’s existing
introduction and hidden publication date. Find it in **Pages**, or use
**Posts → Edit blog page**. It is a real Content page: use the shared editor for
text, images, tables, and other rich blocks above the automatically paginated
post list. Saving changes the draft; **Publish / Update live page** changes the
public archive. Preview combines unsaved introductory content with live posts.

Choose this page in **Navigation → Homepage** and save navigation to make the
blog appear at /. Pagination then uses /?page=2; /blog?page=2 temporarily
redirects to it with no-store. Post URLs stay /blog/{slug}. Existing legacy Blog
menu targets and real page references resolve to the same canonical location;
new destination choices offer the actual page once.

The page’s /blog address is fixed, and the page cannot be deleted accidentally.
You can unpublish it: /blog becomes unavailable, its menu targets disappear,
and a selected unpublished homepage shows the neutral holding page. Individual
published posts remain available. Hiding the title/date or publishing an empty
introduction is supported. All document blocks keep their position on paginated archive pages.

Content owns a nullable, immutable routeKey on feature pages and exposes only
published page snapshots across modules. A tagged PagePresentationProvider in
Blog renders the archive for blog.index; Content’s generic public controller
knows no Blog classes. Other modules can provide their own feature-page
presentation. The migration preserves ordinary pages and homepage/menu settings.
Downgrading retains edited page content; upgrading recognizes that Blog page
instead of creating a duplicate.

## Comments and moderation

Signed-in Users, Editors, and Administrators can comment on published posts.
Comments use plain text (1–5,000 characters) and the account's unique public
username. The prefilled identity field cannot be edited, and forged names or
author IDs cannot override the signed-in account. Existing comments display the
account's current username, including after a rename; comment text and moderation
history are preserved. Account emails are never used as public names. Anonymous readers are offered
a sign-in link that returns them to the post’s comment section.

New comments start **Pending** by default, including staff comments.
Administrators can choose immediate publication in **Comments → Comment settings**.
Confirmation text reflects the selected policy. On a published post, authors see
their own Pending comments with an **Awaiting approval** label; other readers
cannot see them. This private list includes the 20 most recent pending comments
on that post, with a link to **My comments** for older entries. Spam and Trash
remain absent from the post, including for their author. Account-specific
discussion responses are private, no-store and vary by Cookie.

Only approved comments contribute to the public count and its 20-comment
pagination. Submissions use Symfony Form/CSRF and built-in comment protection.
Administrators configure it in **Comments → Comment settings**. Defaults are a
10-second gap after a saved comment, 5 attempts per minute and 30 per hour per
account, 60 per minute and 300 per hour per shared network, and a 10-minute window
for identical text from the same account on the same post. Failed verification
and repeated attempts count toward quotas; failed CAPTCHA does not start the
saved-comment gap. Rejected submissions preserve text and return HTTP429 with
the actual retry delay. Core limits run before persistence, CAPTCHA requests
and AI moderation, including when plugins are disabled.

Install the included **CAPTCHA** plugin through Composer (already installed in
this checkout), then open **Plugins → CAPTCHA → Settings**. Save a Cloudflare
Turnstile site key, allowed hostnames and secret. The secret is encrypted in a
Symfony vault under var/plugin-secrets, never stored in plugin settings or sent
to the browser. **Test saved configuration** verifies the saved widget without
creating a comment or AI check. Enable the plugin from Plugins after setup;
incomplete settings cannot be enabled. Disabling keeps settings and secrets.
While enabled, missing/expired verification or provider outages reject the
submission and keep its text for retry. Browser challenges contact Cloudflare;
server verification sends only the token and secret, not comment or account data.
Use [Cloudflare's setup guide](https://developers.cloudflare.com/turnstile/get-started/)
for keys and hostnames. Public widget scripts load only on protected forms;
the admin test page loads one only when explicitly opened.

Administrators open **Comments → Needs review** for one paginated inbox.
A comment appears once whether it is pending, AI-flagged, or has a failed check.
Published comments with unresolved concerns appear here too; Spam and Trash do
not. All comments and publication-status filters remain available. Approve, return to Pending, mark as Spam,
move to Trash, or restore to Pending. Changes require CSRF and the expected
comment version; stale moderation returns a conflict instead of overwriting
another review. Editors and regular Users cannot moderate. Reviewers can open
the author account and published post from the queue.

Unpublishing or deleting a post removes its comments from public view. Comments
remain in the moderation queue for review, including comments on deleted posts.
No email notification, nested replies, or permanent comment deletion is added.
The blog_posts and blog_comments tables reference IDs rather than cross-module
ORM associations.

Design references: [Ghost’s custom content plus post list](https://ghost.org/tutorials/custom-homepage/)
and [WordPress’s comment moderation model](https://wordpress.org/documentation/article/comments-in-wordpress/).


## Page composer

Use the existing page editor's Insert menu or slash commands to add Section,
Columns, Button, Link card and Embed. Content remains in the document and uses
the same autosave, recovery, patterns, preview and publication workflow.

- **Section:** group content, choose the theme's default/subtle/accent background,
  content/wide width and compact/normal/spacious spacing. Wide uses the space
  provided by the theme rather than forcing content outside its page frame.
- **Columns:** two equal, three equal, wide left or wide right. Columns stack on
  narrow screens and in narrow content areas. Reducing three columns to two
  keeps the removed column's content. Stack content removes the column layout
  while retaining its blocks; Ungroup section retains the section's content.
- **Button:** editable label, destination, primary/secondary style and alignment.
- **Link card:** an editable title, short description and destination.
- **Embed:** paste a Google Calendar embed URL, HelloAsso campaign/widget URL,
  OpenStreetMap export/embed URL or Mailchimp hosted signup link. You can also
  paste the provider’s iframe code; the editor extracts its URL and discards HTML. Unconfigured embeds remain private editor placeholders and are
  omitted on public pages. Editor Preview shows the provider and source link;
  published pages show the frame. Mailchimp uses its hosted signup page.
- **Blog posts:** several independent selections can coexist. Keep at most one
  paginated feed; fixed selections keep showing their latest matching posts when
  visitors navigate the paginated feed.

Open local block settings to adjust a block. Add content inside a section/column
and use its usual slash menu. Images, files, videos and galleries keep their media
library workflow inside columns; select media and use its local Details action.
Sections retain the existing page block drag handle.

Themes own colors, typography, page width, backgrounds and card/button treatment.
The composer stores semantic choices rather than arbitrary CSS, HTML or scripts.
Sections can contain columns; columns contain ordinary blocks. Containers do not
nest recursively.

## Blog posts block and featured images

The Blog post list is now a real **Blog posts** block in the page document. The
upgrade appends that block to both the existing draft and published Blog page,
retaining its content, draft privacy, list layout, and ten-post pagination. The
page version changes so a stale editor cannot silently overwrite the migration.

In a page, type **/blog** or use the Insert menu, select **Blog posts**, and move
it with the normal block grip. Put headings, images, calls to action, or other
blocks above and below it, including inside sections and columns. A page supports
up to ten feeds, with pagination enabled on at most one. Additional feeds start
with pagination off and retain independent category/tag filters and card layouts.
Deleting it removes the post list; a fixed list is no longer appended by the
template. Pages containing just the feed can also be published.

Select the block to configure **Grid / List**, two or three columns, 1–24 posts
to show, pagination, and image, excerpt, and publication-date visibility. New blocks default
to a three-column grid with nine posts. Pagination is on by default. Turn off
**Show pagination** for a latest-posts section: it shows only the selected number
of newest matching posts, with no page navigation. These settings belong to each
block, so a homepage can show a short selection while the Blog page stays paginated. Layout changes participate in Undo,
autosave, recovery, preview, and the normal draft/publication workflow.
The editor’s sample cards illustrate the layout; page Preview renders live
published posts. Public pages resolve the live query on the server and load no
editor framework. Ordinary pages can use the same block, including as a homepage.

Themes can offer their own card designs without changing the saved feed.
In **Appearance > Editorial > Design > Post grid**, choose **Equal cards** or
**Lead story** (Editorial's default). Lead story makes the newest matching post
larger on page one of a grid, with a cropped image and responsive stacking.
Later pages and list feeds retain equal cards. Each Blog posts block also offers
**Card layout: Theme default / Equal cards**. Choose a category or tag filter and
Equal cards for a regular selection while another page uses the theme’s lead
layout. This overrides only that block, without changing the theme default.
Automatic category and tag archives continue to use the theme default.

Posts now have **Featured image** in Post settings. Choose/upload from the same
media library, enter alternative text, change the image, or remove it. The image
is separate from the body and supplies the article header and listing thumbnail.
An image block above the feed can serve as the Blog page’s own cover/header.
Featured-image choices are versioned draft/live snapshots: saved replacements
stay private until publication, and media visibility follows all live page/post
references rather than one placement.

Blog cards and headers request actual responsive 320/640/1280 WebP variants,
with lazy loading for cards and reserved image dimensions. Variants preserve
aspect ratio, avoid upscaling, retain transparency, and normalize JPEG EXIF
orientation. Very tall images are bounded to 4,096 pixels in height. The service
resizes before rotation to keep temporary image memory bounded. Valid images GD
cannot decode, such as animated WebP, fall back to the already-authorized original.
Originals stay unchanged. PHP GD and EXIF extensions are runtime requirements, declared in
Composer; no Node runtime or external image service is needed.

Derived files live outside the web root under var/image_variants_ENV. They are
rebuildable caches, written atomically under a Symfony Lock. Every variant
request rechecks the original asset’s current publication/editor permission
before serving a cached result, with private/no-store response policy. Clearing
a featured image does not remove public access if another live placement uses it.

## Registering feature blocks

The reusable editor accepts per-instance customBlocks definitions; it imports no
Blog or CMS code. A definition supplies a stable name, defaults, typed fields,
label/search terms, a maximum instance count, and an optional DOM preview.
The CMS registers blog.posts in frontend/cms/blog-blocks.js. See the reusable
editor README for the embedding API and examples.

On the server, register a Content Contracts DynamicBlockType with the
app.document_block_type tag for settings normalization and a maximum instance
count. Register a DynamicBlockRenderer with app.document_block_renderer to return
a BlockPresentation containing a module-owned Twig template and view data.
Blog provides both registrations. Names and scalar settings are persisted in a
root-only dynamicBlock node; queried posts, example cards, templates, and HTML
are never persisted as block content.

Content’s document boundary validates the registered type, its settings, root
placement, and instance count, with at most ten dynamic nodes in a document.
The shared Twig renderer dispatches only registered server presentations.
Unknown blocks retain their data in the reusable editor; the server refuses
unregistered new saves and omits unavailable renderers. New feature blocks can
therefore be implemented by a module without adding Blog conditions to the
core editor or Content document validator. This is a developer extension API;
the admin does not accept executable code or arbitrary HTML blocks.

## Members and account emails

Accounts have a unique public **Username**, separate from their name and private
email. Choose it during registration or admin account creation, and edit it in
**My account** or **Users**. Usernames are case-insensitive, saved in lowercase,
and accept 3–40 letters, numbers, underscores or hyphens, starting with a letter
or number. They identify comments; contact forms use the account's username and email.
Signing in still uses an email address.

The username migration preserves accounts, passwords and permissions, assigning
existing accounts a unique, email-free handle. Choose a preferred username in
**My account**. Changing it follows the existing profile-save behavior: current
sessions and remembered logins are invalidated, so sign in again afterward.

Administrators can open public registration in **Account settings**. It starts
closed. Public signups always receive the User role and must verify their email
before signing in or commenting. Existing accounts remain verified on upgrade.
The public account area supports usernames, names, password changes and a private,
paginated **My comments** history with moderation status.

Verification links expire after 24 hours; reset links after one hour. Tokens are
random, stored as hashes, single-use and invalidated when account details change.
Password reset and resend requests use generic responses and rate limits.
Password changes require the current password. Saving profile changes signs out existing sessions.
Public names are separate from private email addresses.

Symfony Mailer is installed through Flex. The committed development default is
MAILER_DSN=null://null: it records messages in the development profiler without
sending them. Configure real delivery in the ignored .env.local before opening
registration:

    MAILER_DSN=smtp://your-provider
    MAILER_FROM="Your site <accounts@your-domain.example>"
    DEFAULT_URI=https://your-domain.example

Use your provider's authenticated DSN and URL-encode its credentials. Do not put
real credentials in the committed .env. Account email links use DEFAULT_URI,
never an untrusted request Host header. Configure your deployment's environment
values for production. The account settings screen indicates disabled delivery.

## Revision history

**History** in each saved page/post editor lists the latest 50 snapshots. Compare
two versions or compare one against the current draft, including content, layout,
display settings, featured image, taxonomy and search/sharing metadata. Restoration
uses the current version check and creates a draft; published content stays live
until an editor publishes the restored version. Stale restores return a conflict.

Snapshots are recorded in the same transaction as content and media-reference
updates. The migration seeds an initial snapshot for existing pages and posts.
The independent History module discovers content adapters through a registry.
Content and Blog depend only on its recording contract.

## Categories, tags and filtered feeds

Use **Categories & tags** to maintain site-wide terms, then assign them in post
settings. Terms use stable IDs; category/tag archives show published post
assignments only. Renames retain assignments. Used terms cannot be removed until
their draft/live assignments are cleared.

The **Blog posts** block can filter by a category, a tag, or both. Its layout and
other controls continue to work in pages and on the homepage. Assignments are
drafted independently of the live post and are published with it.

## Search and social sharing

Page and post settings include **Search & sharing**: search title/description,
social title/description/image and a noindex choice. Empty fields use the title,
summary and, for posts, featured image. Preview uses the unsaved settings;
public metadata uses only the live snapshot.

Public HTML includes canonical, Open Graph and Twitter metadata. The XML sitemap
at /sitemap.xml contains published, indexable content and canonical homepage
addresses; draft edits do not change its publication timestamp. A noindex choice
removes content from the sitemap and adds robots metadata. It does not restrict
access. Social images use the shared media library and follow draft/live access
rules.

## Reusable patterns

Use a block's hover grip and **Save as pattern**, or open **Patterns** in the
toolbar or slash menu and choose **Save selected blocks**. Selection saves whole
root blocks, preserving tables, lists and inline formatting. Search the library
and insert a pattern at the cursor; slash insertion is a single undoable action.

Patterns are shared among site editors. Each insertion makes independent content:
renaming or removing the saved pattern does not alter existing pages. Manage names,
preview content and remove patterns from **Patterns** in the workspace. Save
revised blocks as a new pattern from the editor. Custom block limits still apply,
so a pattern cannot add a second paginated feed or exceed the page’s block limits.

The Patterns module persists normalized document JSON and private media usage.
A pattern alone never grants public access to an image. The reusable editor
receives optional host callbacks; fetching, CSRF and the library dialog live in
the CMS adapter. Public pages continue to render on the server without editor JS.

## Themes and Appearance

Administrators can install ZIP themes, customize draft design preferences,
preview real public pages and apply them explicitly. After Hours, Evergreen, Editorial, Atlas, Mosaic and Folio are included. Saving a design does not change the live site; Activate or Apply saved
design publishes it. Switching themes preserves content, navigation and preferences.

Public layouts/styles are separate from workspace, login and account screens.
Themes provide body slots and static assets; the core retains metadata, queries,
publication rules, forms and permissions. After Hours demonstrates a photographic
cover with an editable section/column layout and a compact writing index, using
bundled local fonts. Its optional footer note is its only shared area. No Node runtime is required. Uploads
use the CMS89 API1 format, a dedicated strict Twig Sandbox and validated immutable
packages outside the web root.

See themes/README.md for the authoring API, theme:validate/theme:pack commands,
trust boundary, file limits, preview behavior, backups and replacement workflow.

### Tags while writing

Post settings now provide a Tags input: type to search existing tags, choose a
suggestion, or select Create tag to add and select one immediately. Enter accepts
the highlighted suggestion; arrow keys and Escape navigate/dismiss the list.
Selected tags appear as removable chips. Removing a chip changes the draft's
assignment; it does not delete the tag from the shared library.

New tags are reusable site-wide. Names are normalized and reused case-insensitively,
with safe generated slugs and serialized creation to avoid duplicate names.
The normal draft/live boundary still controls when a post's tag assignments
become public. Categories and tags together remain limited to 50 per post.

### Theme-owned layouts and customization

Themes declare their user-facing controls in theme.json. Appearance renders only
those controls, with author-defined choices and validation. Evergreen starts with a quiet reading layout and offers an optional sidebar;
Editorial offers complete reading/sidebar
variants with post details and navigation. Custom settings can be color, select,
boolean or bounded text. Fixed values are enforced on the server.

The retired global tag-position choice no longer rearranges templates. Existing
preferences remain stored; unsupported values are ignored safely. Labels and
spacing for categories/tags remain, while the theme owns their organization.
Use Save design → Preview → Apply to publish changes. See themes/README.md for
the manifest schema, region contract and authoring examples.


## Theme areas

Themes provide regions for shared site structure. Open Appearance → Sidebars to
manage the sidebar's default blocks, reusable arrangements and content-kind rules.
Pages, posts and archives follow those rules automatically. Other regions, such
as footer columns or a closing note, remain under Theme areas.

Themes choose area names, available block types, limits, placement and supported
contexts. Authors can reuse an area across templates or provide distinct footer
regions. Area aliases preserve saved content when a region is renamed.

Each theme retains its own draft and published arrangements. Custom content uses
the shared rich editor and saved patterns. Preview first, then publish sidebar
changes directly from the workspace; unrelated design and footer drafts remain
private. Use Apply saved design for broader changes or theme activation.

PHP modules register types through SidebarBlockType and SidebarBlockRenderer,
without coupling theme packages to module internals. See themes/README.md and
themes/theme.schema.json for the manifest and extension contracts.


## Explore different designs

Open Appearance to compare six included themes. Atlas demonstrates a navigation
rail and closing note; Mosaic demonstrates a magazine layout, discovery rail and
three independent footer columns; Folio demonstrates split headings, featured
post imagery and an editable feature band. Their regions appear by default so
you can explore them immediately with your published content.

Choose Customize, switch the preview between pages and posts, and inspect Theme
areas to edit each region's blocks. Each theme exposes its own useful layout
controls. Previewing leaves the live theme unchanged until you apply a design.
See themes/README.md for the overview and each theme's README.md for a walkthrough.


## Polished theme controls and previews

Atlas, Mosaic and Folio 1.1 include complete styling for rich documents, featured
images and captions, navigation, forms, search, comments, pagination and custom
area content. Their own controls expose palette, reading typeface/width, corners
and post-topic visibility where appropriate. Existing theme settings and block
arrangements remain compatible.

Appearance previews now let you compare desktop, tablet and mobile widths.
A desktop preview keeps its desktop layout even when the admin panel is narrow.
Use Open preview for a full-size view; changing preview size does not apply the
theme or change published content.


## Shared sidebars, automatic defaults and page exceptions

Open **Appearance → Sidebars** on the active theme. Choose which sidebar appears
on Pages, Blog posts, Blog archives, and the Homepage where supported by the
theme. A theme can offer multiple regions; each region has its own picker for
the normal theme layout, no sidebar, default blocks, or a reusable named sidebar.
The Homepage inherits its actual page/blog kind independently for each region.

Create a reusable sidebar, arrange its allowed blocks, select where it appears,
and **Publish sidebar changes** without leaving the editor. Existing published
pages following that rule update immediately; their private content drafts are
not published. You do not need to activate the theme again or visit each page.
The default-block editor is focused on the sidebar rather than unrelated regions.

Preview an arrangement even before it is assigned. Saved-theme previews are
administrator-only and keep the selected arrangement while navigating public
pages; they never change the live site. Inactive themes must be activated
explicitly in Design before sidebar publication is available.

The page editor shows the inherited sidebar first. **Override for this page** is
an optional advanced choice for an exceptional page; reset it to follow site
defaults again. Existing explicit choices keep working. Their changes use normal
page publication, while shared sidebar updates have their own publication step.

Themes decide the supported contexts, region, allowed blocks and choices.
Evergreen, Editorial, Atlas and Mosaic support shared sidebar defaults.
Atlas retains its essential navigation rail when sidebar tools are hidden.
Folio deliberately keeps a sidebar-free layout. Missing arrangements or a changed
theme fall back to the current site default, with a warning in the page editor.

Publishing sidebars preserves unrelated color, typography, layout-setting and
footer drafts. Theme activation still applies the entire saved design. Removing
a shared sidebar resets its draft content-kind rules to the theme layout; the old
live arrangement remains until sidebar changes are published.

Mosaic 1.4 demonstrates a navigation/topics sidebar on the left and discovery
sidebar on the right. On wide screens they surround the article; smaller screens
move the supporting regions below the content. Hiding either region removes its
column, and hiding both leaves the main content without sidebar columns. Footer
regions retain their own configuration.

Multi-region themes use the same Sidebars workspace and one Publish action.
Creation asks which region the arrangement belongs to only when there is a choice.
The page editor can override or reset each region independently. Existing
single-sidebar themes, flat page choices and saved arrangements continue to work;
the authoring API and compatibility rules are in themes/README.md.

## Site identity, search, redirects and galleries

Open **Site settings** to set the public name, optional tagline, logo, site icon,
default sharing image, contact email and up to eight labeled social links.
Images come from the shared library. Save applies the identity across themes
without changing navigation or theme settings; switching themes retains it.
A page/post sharing image, or a post's featured image, takes precedence over the
site fallback. Selected site images become public until their last live use is
removed. The admin product name remains CMS89.

**Search the site** is available as a navigation destination and a theme-area
block. It searches published page/post snapshots together; filters narrow results
by type. Matching titles rank before body matches, followed by publication date
and stable identifiers. Queries are literal, support Unicode case matching on
SQLite, and return short excerpts around the match. The result page has useful
empty states, ordinary GET filters/pagination, and noindex metadata. Existing
blog-only search URLs and saved blog.search blocks remain supported. Modules can
contribute providers through Search Contracts; see src/Search/README.md.

Changing a draft URL leaves its live address alone. Publishing remembers former
addresses, which redirect directly to the current published page/post without
chains. Unpublished/deleted targets return 404. Old aliases track the current
homepage when appropriate. A reused URL belongs to its new content, and reverting
to an old slug does not create a loop. Redirects preserve query parameters and
use 301 with no-store so future URL reuse remains possible. URL ownership is
updated in the same transaction as publication, including optimistic conflicts.

Open **Media → Galleries** to create a named gallery, choose existing images or
upload new ones, arrange them, and add alternative text/captions. A gallery can
reuse images from any collection without copying the files. Collections organize
files; galleries arrange images for display. Galleries support up to twenty
images, 2/3/4-column grids, manual slideshows and optional lightboxes.

Use **/gallery** or Gallery in the editor toolbar to choose a saved gallery,
create one, or insert an independent copy. Existing page-only galleries keep
working and can be saved to the gallery library without reselecting images.
The editor commits insertion, replacement or detachment as one Undo step.

Saving a shared gallery explicitly updates every linked use; the editor shows
where it is used, including live placements. This is a separate library save,
not a page draft change or an Undo action. Its editor preview refreshes without
dirtying the page. Adding a gallery placement to a page/post/theme still follows
that content's normal publication flow. Independent copies stay unchanged when
the original gallery changes.

Archiving removes a gallery from new selections while preserving its existing
embeds and settings; restore makes it selectable again. Gallery writes use
expected versions. Conflicting edits stay in the form with reload/download
options. Image visibility follows current gallery membership and the publication
state of its referring content, so new images work after a shared update and
removed images do not remain exposed by stale placement previews.

Public galleries use responsive thumbnail variants and lazily load images.
Linked images still work without JavaScript. Slideshows use explicit controls
without autoplay; the optional lightbox supports keyboard navigation, Escape,
slide announcements and focus restoration. The gallery script loads only when
the final public layout contains an interactive gallery, including theme areas.
Private previews remain static inside their existing sandbox.

### Workspace review queues

The workspace opens at **/admin** with an Overview. Administrators can open
**Needs review** from any admin screen to reach the unified Comments inbox and
unread contact messages. Pending approval, AI flags and failed checks contribute
to one unique comment count and one Comments entry. Sidebar badges link to those
same queues; the AI plugin keeps its own check history and settings. Editors keep content shortcuts without private moderation
or inbox counts.

AI moderation settings start with an explicit flagged-comment policy: keep the
current status and flag, or move flagged comments to Pending. Human moderation
resolves the AI task while keeping its saved explanation; automatic holds keep
the flag open for review. Unread contact messages can be filtered and marked read.
See [plugin review contributions](src/Plugins/README.md#administration-review-queues)
to add another queue.

### Compact workspace and comment feedback

The workspace uses compact spacing across lists, forms, settings, appearance,
media and editor panels. Desktop controls use a compact density, with larger
targets on touch devices.

The editor remembers whether settings are shown or hidden across pages and
posts in the current browser. Focus mode is temporary and does not change that
preference. The workspace header's **Dark mode** switch remembers its light/dark
choice independently of the public site theme; before a choice is saved it
follows the system appearance. Browser storage being blocked does not prevent
editing or switching the current screen's appearance.

Contact submissions add an unread **Contact messages** item to Needs review,
a contact-plugin sidebar badge, and an Overview card. Opening a message keeps
the notification until an administrator explicitly marks it read. Message
contents and counts remain private to administrators.

The Comments inbox provides direct moderation decisions, including Keep
published for a published comment with an unresolved concern. Decisions retain
the current filter and page; removing the last row returns to a valid page.
The plugin's detailed review screens exclude spam, trashed and deleted comments
from active checks; All checks preserves their history. Author, post and publication status stay visible,
with provider details and secondary actions in a disclosure.

Signed-in authors can see their own pending comments beneath a published post,
clearly labeled Awaiting approval. Other visitors see approved comments. Private
pending feedback stays separate from the public comment count and pagination.

## Publishing and portable content

See docs/publishing.md for scheduling, cron setup and shareable previews,
docs/backups.md for export/review/restore and archive scope, and docs/series.md
for ordered post series and optional tables of contents. All run with PHP;
compiled editor assets are included.

## Local AI connections

Editors can create scoped, expiring MCP connections from AI connections in the
workspace. The PHP STDIO server supports editorial search, draft edits, media
reuse and preview links. See docs/mcp.md for local and Windows/WSL setup.
