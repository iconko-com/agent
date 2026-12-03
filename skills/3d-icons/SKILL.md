---
name: 3d-icons
description: 'Use icons well in UI, slides and documents. Use whenever a page, landing page, app screen, dashboard, deck, email or document needs icons or illustrations: decide where icons actually help, pick one consistent style, size and space them, write alt text, load them fast, and only use images you are licensed to use. Works with any icon source; uses the Iconko tools for 3D icons when they are connected.'
license: MIT
---

# 3D icons

Icons should make a page easier to scan, not decorate every surface.
Follow these steps whenever you add icons or small illustrations to a
web page, app screen, slide deck, document or email.

## 1. Decide where icons help

Use icons where they help people find or recognise something quickly:

- a row of features, benefits, steps or categories
- navigation, tabs and empty states
- a hero or section that needs one strong focal image
- slides, where one clear image per idea beats a wall of text

Leave them out of body text, form fields that already have labels,
buttons whose text is clear on its own, and every bullet of a long
list. If removing an icon loses nothing, remove it.

Never let an icon carry meaning on its own. Pair it with a visible
label, unless it is a universally known control (close, search, menu),
in which case give the control an accessible name.

## 2. Pick one style and keep it

Mixed styles look accidental. For a given page or deck:

- Use **one family**: all 3D, or all flat, or all line icons. Do not
  mix 3D icons with flat line icons in the same group.
- Keep the **same angle, lighting and level of detail** within a
  group. Prefer icons from one library or one set.
- Match the product: 3D icons suit friendly, consumer and marketing
  surfaces (landing pages, onboarding, empty states, decks). Dense
  tools and data tables usually read better with small line icons.
- If the project already has an icon set or a design system, use that
  first. Add a new style only if the person asks for it.

## 3. Size and spacing

3D icons have depth and shading, so they need more room than line
icons to read well.

| Use | Display size |
|-----|--------------|
| Hero or section focal image | 160 to 320 px |
| Feature or benefit grid | 64 to 96 px |
| Cards, list items, empty states | 48 to 72 px |
| Inline with text, buttons, navigation | Use a line icon instead; 3D detail is lost below about 32 px |

- Keep every icon in a group **the same size**, aligned on the same
  baseline or centre line.
- Leave clear space around each icon, at least a quarter of its width,
  so the soft shadows don't touch neighbouring content.
- On slides, place icons on a plain background with enough contrast;
  3D icons usually look best on white or very light backgrounds.
- Check the result at a phone width (about 390 px) and a desktop width
  (about 1440 px). Grids of icons should wrap cleanly, not shrink until
  the icons are unreadable.

## 4. Alt text

- **Decorative** (the label next to it says the same thing): `alt=""`,
  so screen readers skip it.
- **Meaningful** (the icon is the content, such as a hero image): a
  short description of what it shows, for example `alt="Rocket taking off"`.
  Don't start with "Image of" or "Icon of".
- In decks and documents, add alt text in the image's description field
  the same way.

## 5. Files and loading

- Use **transparent PNG**, or AVIF or WebP if the project already
  serves them, never JPEG (it adds a white box around the icon).
- Serve a file at least **twice the display size** for sharp screens:
  a 96 px icon needs a 192 px or larger image. Use `srcset` when
  several sizes exist.
- Always set `width` and `height` (or an aspect ratio) so the layout
  doesn't jump while images load.
- Lazy-load icons below the fold (`loading="lazy"`); load the hero
  image eagerly.
- Save icons into the project (for example `public/icons/`) rather than
  hot-linking someone else's server, unless the library tells you its
  links are meant for embedding.

## 6. Licensing

Only use icons the person is allowed to use.

- Don't copy images from search results, stock sites, other people's
  products or preview pages. A preview shown while browsing a library is
  usually not licensed for use.
- Use icons from the project, from a library the person has a license
  for, or from a clearly open-licensed set, and follow its terms
  (attribution, no use in logos, and so on).
- If you can't confirm a license, say so and suggest where to get
  licensed icons instead of using the image anyway.

## 7. Using Iconko

If the Iconko tools (`search_icons`, `get_icon`, `list_categories`,
`get_hd_icons`) are available, they are a good source of consistent 3D
icons: 13,000+ in one matching style. Follow the `iconko` skill for how
to search, choose and insert them, and what to do when the person
doesn't have an Iconko plan.

If they aren't available, everything above still applies with the
icons the project already has or the person provides.

## Before you call it done

- [ ] Every icon earns its place; no icon carries meaning alone
- [ ] One style per group, same size, aligned
- [ ] Correct display size for its use, with room around it
- [ ] Alt text: empty for decorative, short description for meaningful
- [ ] Transparent files at 2x, width and height set, lazy below the fold
- [ ] Every icon comes from a source the person is licensed to use
- [ ] Checked at phone and desktop widths
