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

Below them, the footer line shows the site name and tagline, the contact email
and social links from **Settings > Site identity** as buttons, **Back to top**,
and the sign-in link. On phones the navigation strip folds behind a labelled
**Menu** button, and breadcrumbs replace the separate back link wherever they
are shown.

## Components from everyday sections

Nothing here needs a special block or setting. Mosaic recognises patterns
written with the normal section, column and text tools, and leaves anything else
as written. Each component follows the width of its section rather than the
window, so it also fits between both rails:

- **Opener.** A page's first **Accent** section with columns opens like a feature,
  under a rule in the accent color. A sized photo alone in its column becomes a
  square portrait framed in ink with two offset tiles behind it, like the
  masthead stamp, and stays beside the text until the section is really narrow.
  Other photos sit beside the text in wide sections and below it in narrow ones.
  Two equal columns lean toward the text, on whichever side the picture sits;
  other column layouts keep their own proportions.
- **Kicker.** A first paragraph holding only **Gray** text becomes a section
  kicker in small capitals behind a short rule, such as "Experience".
- **Headline marker.** A colored phrase inside a heading sits on a soft slab of
  its own color.
- **Ruled columns.** A **Three equal columns** row of text (no images, galleries,
  videos or embeds) is ruled like magazine columns.
- **Skill tile.** A paragraph that starts with bold text, then a line break
  (Shift+Enter), then **Gray** text becomes a small tile with an accent edge.
- **Timeline.** A **Wide right column** row whose left column holds only **Gray**
  paragraphs (the dates, then optionally a place) is one stop: the dates as a
  kicker, the place beside a pin, and the story on a ruled line with a square
  marker, filled for the first stop after a heading. A last **Gray** paragraph is
  shown as a footer with a tag icon. Divider lines between stops are hidden, and
  long dates wrap inside their column.
- **Closing band.** When the last section of a page has the **Subtle** or
  **Accent** tone and contains a button, it becomes a dark band like the footer,
  under an accent rule, with paper-colored buttons. A **Three equal columns**
  row of text in the band becomes a wall of tiles, like the masthead stamp: the
  first tile in the accent, each button at the foot of its tile. Where the band
  is too narrow for three across, the first tile stands tall beside the other
  two; phones stack them. Skill tiles placed right after join the same wall, and
  timeline stops in the band take its colors.
- **Buttons.** Buttons placed one after another share a row, and a button to
  another site shows a small arrow (links to this site's own pages do not, even
  written as a full address). Post grids placed in a section drop to two columns,
  then one, as the section narrows, and phones always show one story per row.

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
