# Site administration

## Accounts and sessions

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

See [Plugin API and workflow](../src/Plugins/README.md) for deployment, developer
contracts, theme styling and lifecycle rules.

## Public events and AI comment moderation

Public lifecycle events cover page/post publication, unpublication and deletion,
media creation and collection moves, account creation/update/verification, and
comment submission/moderation. Events contain immutable IDs and public metadata;
they run after a successful flush inside the owning transaction. Use them to
enqueue background work, then perform external calls after commit. See the
[event catalog and listener examples](../src/Plugins/EVENTS.md).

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
See [plugin review contributions](../src/Plugins/README.md#administration-review-queues)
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
