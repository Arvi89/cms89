# Editorial 1.7.0

A newspaper-style publication: a centered serif nameplate, separate navigation strip, strong rules, and compact stories. The optional lead story spans two grid columns on page one while the remaining stories stay dense.

## Layout and shared content

Manage reusable sidebar arrangements and their site-wide assignments in
**Appearance > Site sidebars**. Set a default for pages, posts and blog archives;
the homepage can have its own assignment. Most pages simply follow these rules.
Editing a shared arrangement updates every location that uses it.

Save edits to preview them, then **Publish sidebar changes**. This publishes the
sidebar blocks and assignments without activating another theme, applying
unrelated design drafts, or publishing page content. The workspace stays open.

Choose **Theme layout** to retain this theme's authored layout settings. An
explicit default-area or named-sidebar assignment enables that sidebar even when
the fallback layout is content only. **No sidebar** hides it. The theme still
decides placement, allowed block types and limits.

For a rare exception, expand **Override for this page** in the page editor.
That choice publishes with the page; **Reset to site default** returns it to the
shared rules. Sidebar content remains shared and is edited in Appearance.

Main sidebar accepts recent posts, search, categories and custom rich content.
Post details and discussion remain part of the post template; choosing No sidebar
moves date and topics into the article instead of hiding them.

## Useful design controls

The palette, reading typeface, content width and corner treatment belong to this
theme. Post settings also control categories/tags and the conversation shortcut.
Title and publication-date visibility remain page/post settings.

Post grid chooses Lead story or Equal stories. A Blog posts block can opt out
with Equal cards; list feeds and pages after page one never enlarge the first story.

The theme styles rich headings and marks, lists, checklists, quotes, code,
callouts, tables, image captions, search, pagination, comments and nested menus.
Featured headers use a cropped frame, capped at 420px on larger screens and
260px on phones, so readers reach the article quickly. Inline image alignment,
size, rotation, flipping and captions stay attached to their placements. List/grid
layouts and column settings remain controlled by each Blog posts block.

Menus and columns adapt to narrow screens, keyboard focus stays visible, and
touch controls keep generous targets. Authored text colors and highlights remain
part of the content.

## Authoring

This is a standalone CMS89 theme API 1 package. Its manifest declares its
templates, settings, areas and pageSidebar context policy; CSS contains the
presentation. Copy the folder, choose a different id/name, and use cms89:theme:pack to
produce an uploadable ZIP. See themes/README.md in the application for contracts.

