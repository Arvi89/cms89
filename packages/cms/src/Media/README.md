# Media and reusable galleries

Media owns uploaded images, PDFs, external video entries, optional organizing
collections, and named image galleries. Files are not copied when reused.

`MediaLibrary` manages files and collections. `GalleryLibrary` manages galleries:
ordered image URLs, per-gallery alt text/captions, grid or slideshow settings,
optimistic versions and an archived flag. `find()` supplies editor data and usage
context; `resolve()` supplies only public presentation data, including archived
galleries that are already embedded. Creating/editing galleries does not publish
a page, but saving an existing shared gallery updates its linked presentations.

The editor API uses Symfony request DTO mapping, validation, ROLE_EDITOR and the
existing page_editor CSRF token. The CMS adapter owns API URLs and transport;
the reusable editor accepts an optional `resolveGallery(id, {signal})` callback.
Live NodeViews never mutate stored content. `refreshGalleryPreviews(editor, id)`
refreshes those views after a library save without changing Undo history.

A local gallery stores its images and presentation. A shared gallery also stores
an optional galleryId; its stored images provide a portable saved preview.
Detaching reads the latest gallery and removes galleryId. Legacy documents with
no ID retain their exact local shape and behavior.

Usage projections store `gallery:<id>` for a linked gallery instead of its stale
preview image IDs. `DocumentFormat::imageIds()` continues to return actual media
IDs for validation; `mediaReferenceIds()` supplies file IDs and gallery markers
for the owning module's reference index. Pages, posts, patterns and theme areas
keep their own reference tables. Custom theme-area content can implement the
optional `SidebarMediaReferences` contract without changing other block types.

The Media gallery usage provider expands current membership through the other
tagged usage providers, excluding itself to prevent recursion. It provides
gallery and referring-content links in media details and makes current gallery
images public only while an owner is published. Removing an image therefore
does not leave it public merely because an old page preview still mentions it.

Archive is reversible and deliberately preserves existing renders. There is no
permanent gallery deletion or separate public gallery URL. Gallery contents are
styled with the existing content-gallery classes, so all themes retain control
of presentation and existing public slideshow/lightbox behavior remains shared.

## File management

Assets keep an immutable original filename/storage identity and an optional
editable library title, default alt/caption, optimistic version and archive flag.
Presentation uses the title when supplied and the original filename otherwise.
Defaults are copied only when choosing a new source; placement-specific text is
owned by content. A library metadata save never rewrites saved documents.

Listing applies search, kind, collection, owner usage, publication usage, archive
status and sorting before pagination. Gallery membership counts as saved usage;
public access still requires a published owner. Archive changes library discovery,
not file visibility or renderability of existing content. Generated image variants
serve compact cards and previews without changing canonical image URLs.

Metadata, move, archive, restore and delete operations check the expected asset
version. Bulk collection/archive/restore/delete actions use a single transaction
and reject the whole batch on stale versions. API controllers use validated DTOs
and the shared editor authorization/CSRF policy. PDF downloads retain the
original filename.

Deleting is permanent and only allowed for unused items: any saved usage, drafts
and gallery membership included, refuses the whole request, and archive remains
the safe choice for files that content still references. The record is removed
in a transaction first; generated sizes are then forgotten through
`ImageVariants::forget()`, and the stored file is removed only when no other
asset shares its blob and no content links it by its storage name. A failure
after the commit can only leave an unreachable file behind, never a broken
reference. Deleting a collection keeps its items, which move to no collection
through the usual `MediaMoved` events.

The browser upload queue assigns a random upload key to each file and retains it
on retries. The server derives the asset identity from that key and verifies the
stored blob before accepting a repeated request. It does not create a second
entry when a successful response was lost. Ordinary independent uploads keep
separate asset records; binary image storage can still share identical bytes.
Successful queue entries are not retried, invalid files fail individually, and
leaving the view aborts an in-flight browser request. The server may already have
saved an aborted request; the stable key makes a later queue retry safe.

The CMS uploader retains per-file results until the user reviews them or starts
another batch. An explicit continuation restores a newest-first, any-usage view
and focuses the selected media or gallery browser. Unfinished retryable batches
are guarded against accidental replacement/clearing/closing, and browser
navigation warns before their in-memory file handles are lost. Saved-only batches
and terminal validation failures do not trigger that warning. The upload transport
has a separate 120-second deadline, preserves non-JSON error status, and stops the
queue on login redirects. Progress reports file counts; no simulated byte
percentage is shown. Small image previews use generated server thumbnails.

Explicit retry after an authentication failure first reads the authenticated
editor session endpoint. It obtains the current page_editor token without
rotating it, verifies the original account identity, then updates the shared CMS
configuration before resuming the same upload keys. Another account cannot
silently resume an old batch. Closing/cancelling the check aborts that request.
