# Atlas

Atlas is a knowledge-site design built around a persistent navigation rail and a
comfortable reading canvas. A compact indigo identity, clear sans-serif headings,
quiet borders and generous article spacing keep long pages easy to scan.

## Try it

Open Appearance → Atlas → Customize. The rail is already visible on pages, posts,
the blog archive and the homepage. Preview a short page, a long article, a post
with a featured image and a blog grid before applying the design.

Theme areas provides two shared regions:

- **Rail tools** accepts search, recent posts, categories and custom content.
- **Closing note** accepts custom content below every public page.

Tools live inside a native disclosure that readers can collapse. On a smaller
screen the rail becomes a compact header, its tools can be folded away, and
nested menus expand in place. This works without JavaScript.

## Customize

Design provides the accent, background, text and secondary-text colors; reading
typography; reading width; and corners. Atlas keeps its interface and heading
typography consistent while the reading text can use either a clear sans serif
or a literary serif.

Move the navigation rail to either side, set the fallback visibility of its tools
or hide the closing note, and
choose whether blog posts show categories and tags. Hiding a region retains its
saved blocks. Save and preview changes before applying them.

## Content support

All five presentation slots are included. Atlas preserves page and post title/date
visibility, featured images and captions, media placement transforms, authored
blog list/grid/column settings, comments and account controls. Rich documents
include links, marks, nested lists, checklists, tables, callouts, quotes and code.
Feeds adapt to their available width as well as the viewport.

Search forms, empty states, pagination, discussions, shared blocks and long menu
labels use the same palette and focus treatment. Optional blank widget headings
do not reserve an empty column. Inline content images keep their saved size and
aspect ratio; featured headers use a bounded crop above the article.

Everything is local Twig and CSS. There are no external fonts, JavaScript,
runtime build dependencies or theme-specific routes. Templates and the shell
are in templates/; layout styling is in assets/theme.css; document, form and
component styling is in assets/content.css.

## Site sidebar defaults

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

Atlas assigns **Rail tools**, the shared blocks beside navigation. Hiding these
tools retains the site navigation rail and account controls. Closing note is a
separate theme area.

Featured headers use a cropped frame capped at 420px on larger screens and 260px
on phones. Inline content images retain their saved size, alignment and transforms.
Image captions remain visible below the frame.
