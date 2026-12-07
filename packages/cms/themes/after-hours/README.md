# After Hours

A dark personal journal with a balanced photo introduction, clean image grids,
friendly sans-serif type, soft rounded corners and cobalt details. Navigation,
labels, dates and buttons use the same readable system font as the text; a
monospace font appears only in code. An oversized Anton cover is available as an
explicit design choice. There are no widget sidebars.

## Start and edit

Preview After Hours in Appearance against your own pages and posts, then apply it.
Homepage content is normal editable sections and columns in Pages:

- A first Accent section with two columns becomes the introduction. Put your name,
  headline, introduction and button on the left; a media-library image on the right.
- Choose **Balanced text and photo** (default) or **Oversized editorial cover** in
  Appearance → After Hours → Design. The poster option works best with a short
  headline, hard breaks and a landscape photo. It can also include a featured
  label and Link card in the image column.
- A Blog posts block can show a photo grid or a list. Its image, excerpt, date,
  column count, category/tag filter and pagination settings are respected
  independently. A missing featured image does not create an empty image panel.

Secondary pages can use the same first Accent section and two-column pattern for
a balanced introduction. The oversized cover choice applies only to the homepage.
An introduction image fills its column in a cropped 4:3 frame; give it a width in
the editor, such as for a small portrait, and it keeps that width and its own
shape instead of being enlarged.

Small details work the same on every page: buttons placed one after another sit
on one row, a first paragraph holding only gray text becomes a small accent-colored
label above the heading, and linked headings stay unstyled until hover, with an
arrow when they lead to another site. When breadcrumbs are shown, they replace
the separate back link. The standalone contact form uses a split introduction/form layout and stacks on
phones. Its heading and introduction stay editable in the Contact form plugin;
the direct email link comes from the site identity.

The cover image is reusable media and the layout is portable sections/columns,
not HTML stored inside the theme. Switching themes retains the content. On phones
the introduction and photo stack, grids become a single column, and navigation
becomes a compact menu with a search shortcut.

The footer shows the site name, the contact and social links from Site settings,
and a small **Sign in** button for visitors who are not signed in (**Workspace**
for editors), so the site's own people can always find their way in.

## Theme controls

Wordmark uses the site name when empty. Accent changes the cobalt color.
Show post categories and tags controls full-post topics. Homepage introduction
chooses the balanced or poster cover. Feed content is controlled in each Blog
posts block, without a second theme setting that hides enabled images or excerpts.

The main palette and typography belong to the theme. After Hours offers no
sidebar regions. Its optional Footer note area accepts one custom content block
and is managed in Theme areas.

## Journal and article pages

The Blog page stays normal page content: an introduction section can precede its
Blog posts block. Grid/list choice, filtering and pagination remain authored block
settings. No personal copy or media IDs are built into the theme.

Article headings, dates and body text share a reading alignment; featured images
have a wider, cropped frame. The first category can appear beside the date when
topics are enabled. Authored title/date visibility, public topics, pending-comment
visibility and sign-in requirements stay under the CMS's existing rules.

## Portable content and forms

Ordinary text pages and posts use a readable measure. Authored title/date choices,
image sizing/alignment/captions, galleries, files, videos, tables, callouts, code,
checklists, embeds and links keep their normal CMS behavior. Search, account links,
contact forms and discussions use the same dark surface and control palette.

## Development

CMS89 theme API 1: five Twig slots and three stylesheets for shell/feeds, document
content/components and composer. Core slots retain routes, escaping, forms,
publication rules and access control. No theme JavaScript or runtime Node process.

Text uses the visitor's system sans-serif (San Francisco, Segoe UI, Roboto and
similar), so nothing is downloaded for body type. Anton, used only by the oversized
cover, is bundled as WOFF2 with Latin and Latin Extended subsets and loads locally
using font-display:swap. LICENSE.txt contains the full SIL Open Font License
notice, sources and binary hashes. Version 1.3.0 replaced the IBM Plex Mono
interface font and square controls with this friendlier look.

Post-card category/tag data are public scalar lists. readingMinutes can be null
for custom/older renderers; hide unknown metadata instead of inventing a value.
The standard Blog posts renderer computes it from the published document.
