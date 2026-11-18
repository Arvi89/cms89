# Mosaic

A publication design with a sculpted serif masthead, horizontal disclosure
navigation, two independent sidebars, comfortable article measure and a warm
dark footer. Pages and posts retain their own headings, metadata and content.

## Sidebars on both sides

Mosaic demonstrates two theme-owned sidebar regions:

- **Navigation rail**, on the left: an introduction and topics by default.
- **Discovery rail**, on the right: blog search and recent posts by default.

Open **Appearance > Sidebars** to choose the arrangement for each region on
Pages, Blog posts, Blog/archives and the Homepage. Each can use its default
blocks, a named reusable arrangement, or no sidebar. The Homepage can inherit its
page/archive rule. Create or edit an arrangement in the same workspace, then
**Publish sidebars** to update every inheriting page together.

The two regions are independent. Hiding one expands the reading column into its
space. Empty regions create no blank columns. Existing Discovery rail blocks,
named arrangements and page choices still refer to the same stable region ID.
The theme's Show discovery rail setting remains the fallback when that region
follows Theme layout; the navigation rail is visible by default.

Wide screens show navigation, content and discovery side by side. At intermediate
widths the navigation rail moves below the article so the reading column remains
comfortable. On phones both rails follow the article in normal document order.
All their blocks remain available.

## Footer areas

Three separate regions form the footer:

- Footer: About: custom content.
- Footer: Explore: categories, recent posts and search.
- Footer: Note: custom content and links.

Edit footer regions under **Theme areas**. Their drafts publish with the saved
design; publishing sidebars preserves unrelated footer and design drafts. Footer
columns adapt to the number of populated regions and stack on phones.

## Design controls

Customize the accent, paper, text and secondary text colors. Choose a serif or
sans serif reading face, focused or spacious page/article width, and crisp or
gently rounded cards and controls. Display headings retain Mosaic's magazine
character. Archives keep their authored feed layout.

Choose whether the discovery rail and post topics appear in the theme layout,
hide footer areas, or arrange footer content in columns or stacked rows. Explicit
sidebar assignments take priority over their fallback theme layout. Hidden
regions keep their saved blocks.

## Optional page exceptions

Pages normally follow the shared rules. For an exception, expand **Override this
sidebar** under the relevant region in the page editor. Reset one region
to follow its default while retaining the other, or reset all sidebars together.
Page exceptions publish with that page; sidebar blocks remain shared and are
edited in Appearance.

Preview an unassigned sidebar before publishing. Preview changes are private and
do not activate a theme or publish page content. Publishing sidebar changes saves
the current assignments and keeps the workspace open.

## Content and interactions

The theme styles headings, links and inline marks, nested lists and checklists,
quotes, code, scrollable tables, callouts, image placements and captions. Its dark
footer provides corresponding rich-content treatments. Lists and grids retain
their authored feed settings. Search, comments, pagination, account controls and
nested disclosure menus have theme-specific states.

Featured headers use a cropped frame capped at 420px on larger screens and 260px
on phones. Inline images retain their saved size, alignment and transforms.
Titles and dates respect content display preferences. Theme styling does not
change SEO, permissions or publication rules.

The package uses local CSS and system fonts only. Copy the folder and choose a
new manifest id/name to start another theme. Its five template slots, region
policies and defaults are contained here; see themes/README.md for the API.
