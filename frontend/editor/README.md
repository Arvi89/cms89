# Reusable document editor

This directory contains the document editor, independent of Symfony, authentication,
page routes, storage, publishing, and the CMS media library. It is an extractable
source module, not a published npm package. It currently needs Svelte 5, Tiptap 3,
and a bundler that supports Svelte and CSS imports.

- core: document schema, commands, search, emoji, drag behavior, and node views.
- components: Svelte editing controls and the RichTextEditor component.
- styles: editor foundations and shared document rendering.
- tests: command behavior and dependency boundaries.

The CMS adapter lives in frontend/cms. Keep CMS requests and page workflow there.
Use plain callbacks and the existing Tiptap commands for integrations.

## Embed in another application

Import index.js with your application's bundler. It includes the required CSS;
it does not find elements, mount itself, fetch content, or save anything.

```js
import { mountEditor, emptyDocument } from './editor/index.js';

const editor = mountEditor(document.querySelector('#content'), {
    initialDocument: emptyDocument(),
    editable: true,
    onChange(document, { words, outline }) {
        // Store the document using your application's persistence.
        console.log(document, words, outline);
    },
});

const documentToSave = editor.getDocument();
editor.setEditable(false);
editor.setDocument(documentToSave); // Deliberate external replacement.
editor.setEditable(true);
editor.focus();

// When the surrounding view is removed:
await editor.destroy();
```

initialDocument is read once at mount. Regular onChange notifications must not be
fed back through setDocument: replacing content on every save would disturb the
current selection and undo history. Use setDocument for an explicit load, reset,
or recovery. It emits the normal change notification. Keep the returned document's
version field when storing it.

The handle exposes getDocument(), setDocument(document), setEditable(boolean),
focus(), and destroy(). onChange(document, {words, outline}) also runs when the
component first mounts. Outline entries contain title, level, and ProseMirror pos.
onReady(editor) exposes the raw Tiptap instance when an integration needs its
commands. The embedding application owns persistence, retries, and error display.

Svelte applications may render RichTextEditor directly. Its header, footer, and
toolbarActions snippets let the host supply titles, save buttons, or page actions
without adding those concepts to the editor. It also accepts editable and ariaLabel.
Use a separate component instance and handle for every editable document.

## Images

Image layout, captions, rotation, resizing, and serialization belong to the editor.
Choosing/uploading an image belongs to the host. Supply onRequestImage to enable
image insertion and the library/details action:

```js
import { mountEditor, insertImage, updateImage } from './editor/index.js';

const editor = mountEditor(document.querySelector('#content'), {
    onRequestImage: async ({ editor, index, range }) => {
        const attrs = await applicationImagePicker();
        if (!attrs || editor.isDestroyed || !editor.isEditable) return;

        editor.chain().focus().command(
            index === null ? insertImage(attrs, range) : updateImage(index, attrs)
        ).run();
    },
});
```

applicationImagePicker is supplied by the embedding app. Return null on cancel,
or attributes such as {src, alt, caption, size}. size is small, medium, or full;
a percentage width can be supplied instead. Keep the document unchanged while a
modal picker is open, or map/revalidate its target if editing can continue.

The default image-source policy allows HTTP(S) URLs and paths starting with a
single slash. It rejects script/data URLs, credentials, and unsafe path characters.
Pass isImageSource(source) to impose your own policy. The CMS adapter uses its
strict local media-ID policy. Server applications must still validate documents
and authorize media access themselves.

## Files and provider videos

Supply onRequestMedia({kind, editor, index, range, sourceUrl}) to enable File and
Video in the toolbar and slash menu. The same callback can also handle images
when onRequestImage is absent. Existing image callbacks retain precedence.

The host chooses, uploads or reuses media; the editor does no HTTP or storage.
Commit a selection with insertMedia(kind, attrs, range), or update an existing
top-level block with updateMedia(kind, index, attrs). Both are exported from
headless.js and index.js and form one undoable transaction. Leave the document
unchanged while the picker is open so its captured target remains valid.

A file uses {src, name, title, size}; size is bytes. Pass isFileSource(source) to
restrict file sources for your application. The default accepts safe HTTP(S) and
root-relative links. The CMS restricts files to uploaded PDFs.

A video uses {src, title, caption, mediaId}. normalizeVideoSource(url) recognizes
YouTube and Vimeo links and returns canonical sourceUrl, provider and embedUrl,
or null. Vimeo unlisted hashes are retained. Another host may omit mediaId; the
CMS requires its reusable library identity. Arbitrary iframe HTML is never an
input format. Video blocks are lightweight placeholders while writing; exported
HTML uses a responsive, lazy provider iframe without autoplay.

Pasting a supported video link into an empty root paragraph opens onRequestMedia
with kind video and a canonical sourceUrl prefill. The host still saves/reuses
the video before inserting it. Cancelling preserves the empty paragraph. File
and video details belong to each block's hover settings, and text selection
continues to show text-formatting actions only.

## Headless commands and document format

Import headless.js for engine/command APIs without loading Svelte components or CSS.

createEditor({element, document, ...tiptapOptions}) creates a normal Tiptap instance
with the supported extensions. It provides the schema and commands; mountEditor
and RichTextEditor add the toolbar and editing UI. For non-DOM tests use element:
null. Its input is
named document; the visual component's initial value is named initialDocument.

serializeDocument(editor) adds version: 1 to Tiptap JSON. documentStats(editor)
returns word count and headings. contentExtensions(), runAction(), and the image
commands are exported for integrations that need lower-level control. The document
schema is intentionally fixed to the supported blocks; adding a block also requires
the receiving application's validator and renderer to support it.

## Styles and checks

Editor UI foundations are scoped to .rich-text-editor. Shared rendering styles
target .writing-document and .rich-document. CMS page layout styles are separate.
The CMS build copies styles/document.css to packages/cms/public/document.css so server previews
and public pages use the same rendering rules. No Node process is needed at runtime.

From the repository root run npm run check, npm test, and npm run build.
The boundary test prevents runtime editor imports from depending on the CMS or
files outside this directory. The emoji regeneration script is development tooling;
its data license is retained in the generated module.


## Host-defined live blocks

Pass customBlocks when mounting RichTextEditor, mountEditor, or createEditor.
The catalog belongs to that instance; importing the editor registers nothing
globally. Entries use this small configuration shape:

    {
      name: 'example.cards',
      label: 'Example cards',
      glyph: '▦',
      description: 'A live collection',
      keywords: 'collection grid',
      maxInstances: 1,
      defaults: { layout: 'grid', columns: 3 },
      fields: [
        { key: 'layout', label: 'Layout', type: 'select',
          options: [{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }] },
        { key: 'columns', label: 'Columns', type: 'number', min: 2, max: 4 }
      ],
      renderPreview: ({ node, document }) => {
        const preview = document.createElement('p');
        preview.textContent = 'Preview: ' + node.attrs.settings.layout;
        return preview;
      }
    }

A registered block appears in slash insertion and the toolbar Insert group.
Its settings live inside the block and use ordinary undoable transactions.
Fields support select, number, checkbox, text, and textarea controls. Text fields\naccept maxLength (up to 500 characters), matching the stored settings limit. renderPreview is optional,
receives the current node and its owning DOM document, and returns a DOM node;
it does not receive or insert HTML strings. The host supplies executable code,
not end-user-authored scripts. Preview functions should not perform requests or
write outside the returned node. The default view explains that content is live.

Stored nodes have type dynamicBlock and attrs {name, settings}; settings contain
only flat JSON primitives. They are root-only blocks, so inserting from a table
or list places them after that whole root block. maxInstances defaults to ten
and supports lower feature-specific limits. Insertion, duplicate actions, and
paste/drop transactions honor that limit. Unknown block registrations preserve
their stored data and display an unavailable-block notice.

Registrations are fixed for the lifetime of an editor instance, like its schema.
The server remains responsible for its own allowlisted validators, rendering,
publication permissions, and query limits. The reusable editor imports no host
block definitions and performs no requests. Registering a new host block therefore
requires no changes to this library.

## Patterns supplied by the host

onRequestPatterns({editor, context}) enables the optional Patterns insertion
command in the toolbar and slash menu. onSavePattern({editor, document}) adds
Save as pattern to each block's hover menu. Both are hidden when omitted, and
the editor makes no network requests.

The host opens its own library dialog, persists normalized documents, and calls
insertPattern(editor, document, context, validateDocument) only when the user confirms an insertion.
The optional synchronous validateDocument(candidateDocument) callback receives the complete
resulting document and returns false to reject it without changing content or undo history.
Use this hook for the host application’s document size and complexity limits.
Cancellation leaves the document and slash text untouched. The helper consumes
the slash range and inserts whole root blocks as one Undo operation. Existing
schema guards, including custom block instance limits, can reject the change;
the helper returns false so the host can keep its dialog open.

selectedBlocks(editor.state) returns a document containing the whole root blocks
overlapping the current selection, or the cursor's root block. It preserves
nested content and formatting. Both helpers are exported by the headless entry
and main editor entry. Pattern storage and copy-versus-synced semantics belong
to the embedding application.

## Image galleries

The optional onRequestMedia callback receives kind gallery for insertion and
gallery hover settings. Open a host-owned picker without changing the document,
then commit insertGallery(attrs, range, validateDocument) or
updateGallery(index, attrs, validateDocument). The optional validator receives
the complete candidate document and can reject it without modifying content or
undo history.

Gallery attrs are {images, layout, columns, lightbox}. images contains one to
twenty {src, alt, caption} entries; the host's isImageSource policy applies to
every source. layout is grid or slideshow, columns is 2/3/4, and lightbox is a
boolean. Gallery order, captions, alt text and presentation belong to the
placement, leaving library originals unchanged. Galleries are root blocks; a
request inside a list/table inserts after that complete root block.

The CMS gallery dialog selects several existing/uploaded images in one library
visit, retains selections through searching/pagination, and offers drag handles
plus keyboard-accessible arrow buttons for ordering. All settings commit as one
undoable change; cancelling preserves writing and uploaded files remain reusable.

Generated gallery HTML remains a readable linked image grid without JavaScript.
The CMS public script adds a manual slideshow and native-dialog lightbox only
on pages containing an interactive gallery, including theme areas. It uses
lazy responsive image variants; full images load when opened. Keyboard
navigation, Escape and focus restoration are supported. No autoplay is used,
and reduced-motion preferences are respected.


## Page composition

The same document supports section, columns, column, button, linkCard and embed
nodes. A section can contain regular content and column rows; each column can
contain text, media, actions and registered dynamic blocks. Sections and column
rows cannot nest inside columns. This bounded structure stays portable across
themes and avoids arbitrary HTML or embedded application code.

Insert these blocks through the normal Insert or slash menus. Section settings
offer semantic background (default/subtle/accent), content/wide width and
compact/normal/spacious spacing. Column rows offer two equal columns, a wider
left/right column or three equal columns. Reducing three columns to two appends
the third column's content to the second, preserving every block. Stack content
and Ungroup section remove layout wrappers while keeping their content. All
commands participate in normal undo history.

Buttons and link cards use validated links; their text, destination and style
are edited beside the block. Embeds store a provider URL and accessible title.
The editor shows a provider placeholder without loading third-party frames.
The server must validate provider URLs and render its own trusted markup.
An empty embed URL is an editable placeholder.

Composer attributes are presentation requests. Public CSS belongs to the theme;
the editor's composer.css styles only authoring controls. No route, storage,
theme service, API request or authentication enters these editor modules.

Headless hosts can use insertComposer(type), updateComposer(position, attrs),
unwrapComposer(position) and addComposerParagraph(position). Positions are
ProseMirror document positions. Existing image/media/gallery root-index update
commands remain available; updateImageAt(position, attrs),
updateMediaAt(kind, position, attrs) and updateGalleryAt(position, attrs) handle
nested media. Insertions and saved patterns use the nearest document, section or
column content boundary.

RichTextEditor forwards nested media details through the existing host media
callback with an additional position field, preserving the legacy index field.
Headless hosts can enable local details buttons with mediaDetailsKinds (a list
of image/file/video/gallery) and listen for the editor's mediaDetailsRequested
event, whose payload is {kind, position}. Hosts should revalidate the target
while their picker is open. Composer sections and rows continue to move as whole
root blocks using the existing gutter drag handles.


### Dynamic-block document policies

A custom definition may supply defaultsForDocument({document}) to choose initial
settings for a new instance. It may also supply validateInstances(settingsArray)
returning a boolean. This validation sees all instances recursively, including
sections and columns; it runs for insertion, settings changes, paste and undo.
The CMS Blog posts adapter uses these hooks to start additional feeds without
pagination and permit one paginated feed. The reusable editor contains no blog
query or route logic. Server applications enforce the same policy independently.

Provider iframe code can be pasted into Embed settings. It is parsed in detached,
inert template content; only a supported normalized source URL enters the document.
Server applications continue to accept URLs rather than HTML.


### Display headings

Display heading in Insert or the slash menu creates an editable level-one heading.
Use it as the main heading of a landing section; the theme controls its appearance.
When the document provides its own H1, the host can hide the separate page title.
Regular headings retain levels two through four. Stored headings round-trip with
their semantic level and ordinary text formatting.
