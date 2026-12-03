---
name: presentation-icons
description: 'Add icons to slide decks and presentations: PowerPoint (.pptx), Google Slides, Keynote, PDF handouts and HTML decks. Use whenever you build or edit a deck, pitch deck, sales deck, training slides, keynote, webinar or report slides and the slides need icons or small illustrations: decide which slides get one, size and place them on the slide grid, keep one style across the deck, keep them sharp in exports, write alt text, and only use licensed images. Uses the ICONKO tools for full-quality 3D icons when they are connected.'
license: MIT
---

# Icons for presentations

A good slide has one idea, and a good icon makes that idea visible at a
glance from the back of the room. Use these steps whenever you add
icons to a deck you are building or editing.

## 1. Choose the slides that get an icon

Icons help most on slides where people need to recognise and remember
a few ideas:

- **Section dividers and agenda slides**: one icon per section, the
  same icon reused on that section's divider so people know where they
  are.
- **Feature, benefit or value slides**: three to six short points in a
  grid, one icon above each point.
- **Process and timeline slides**: one icon per step, left to right.
- **Problem / solution and before / after slides**: two contrasting
  icons, one per side.
- **Title or closing slide**: at most one large hero icon.

Leave icons off data-heavy slides (charts, tables, dense text), quote
slides and slides that already carry a photo. Never put an icon on
every bullet of a list; if the slide has more than six points, split
the slide instead.

## 2. One style for the whole deck

The deck should look designed by one person:

- Use a single icon family for the entire deck: all 3D, or all flat.
  Don't mix 3D icons with line icons or emoji.
- Keep the same angle, lighting and level of detail. Pick every icon
  for the deck before inserting any, and swap any that look out of
  place next to the others.
- Reuse the same icon for the same concept everywhere in the deck
  (one "security" icon, not three different shields).

## 3. Size and place them on the slide grid

Work on a 16:9 slide (1920 × 1080 px, or 13.33 × 7.5 in in PowerPoint)
with safe margins of about 80 px (0.55 in) on every side.

| Use | Size on a 1920 × 1080 slide | In PowerPoint inches |
| --- | --- | --- |
| Hero icon on a title or divider slide | 320–420 px | 2.2–2.9 in |
| Icon above a point in a 3-column grid | 180–240 px | 1.25–1.65 in |
| Icon in a 4–6 item grid or process step | 120–160 px | 0.85–1.1 in |
| Small marker beside a heading | 64–96 px | 0.45–0.65 in |

- Every icon in a group is exactly the same size and sits on the same
  baseline. Distribute them evenly across the content area.
- Centre the icon above its label in grids; for side-by-side layouts,
  put it to the left of the heading, vertically centred on it.
- Leave at least a quarter of the icon's size as space before the
  next text block.
- Keep the aspect ratio locked. Never stretch or squash an icon.

## 4. Make them readable on the background

- 3D icons with transparent backgrounds read best on plain light or
  plain dark slides. Avoid placing them on busy photos or gradients
  with strong contrast changes.
- On a dark theme, check every icon: shadows inside some icons
  disappear on black. A subtle lighter panel behind the group helps.
- Don't add extra drop shadows, outlines or recolouring to 3D icons;
  it fights the lighting they already have.

## 5. Keep them sharp in every export

- Insert files at roughly twice their displayed size or larger; a
  1024 px PNG stays sharp at every size in the table above, on
  projectors and in PDF exports.
- **PowerPoint (python-pptx)**: add the picture with a fixed width and
  let the height follow, for example
  `slide.shapes.add_picture("icons/rocket.png", left, top, width=Inches(1.4))`.
  Set alt text on the picture (in python-pptx, write the `descr`
  attribute of the picture's `cNvPr` element).
- **Google Slides**: insert the PNG (Insert → Image), then size it with
  Format options → Size and rotation, with "Lock aspect ratio" on.
- **Keynote**: drag the PNG in, then set the width in the Arrange pane
  with "Constrain proportions" on.
- **HTML decks** (reveal.js, Slidev, Marp and similar): use `<img>`
  with explicit `width` and `height` and an `alt` attribute, and keep
  the files in the deck's own folder so the deck works offline.
- Save the icon files with the deck (an `icons/` folder next to it, or
  embedded in the .pptx). Don't rely on links to files hosted
  elsewhere; presentations are often shown offline.

## 6. Alt text and speaker notes

- Meaningful icons (a step or a point with no other picture) get short
  alt text that names the idea: "Rocket, launch phase". Decorative
  icons next to a heading that says the same thing get empty alt text
  (in PowerPoint, "Mark as decorative").
- Don't explain the icon in the speaker notes; notes are for what to
  say about the idea.

## 7. Only licensed images

Only put an icon on a slide if the person is licensed to use it.
Preview or watermarked images from icon sites are not licensed for use
in a deck. If you can't confirm a license, say so and leave a clearly
marked placeholder instead of the image.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`,
`list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one
consistent style, which suits decks well:

1. Write down the idea of each slide that gets an icon, in two or
   three words.
2. Call `search_icons` for each idea and choose one result per slide,
   keeping the whole set consistent. Show the person the chosen set
   (names and preview links) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs. Download each
   full-quality PNG into the deck's folder or embed it in the file,
   and use the icon names in the alt text.
4. Previews from `search_icons` are for choosing only. If
   `get_hd_icons` reports that the person has no plan, tell them that
   full-quality icons need an ICONKO plan, and build the deck with
   marked placeholders where the icons will go.

## Before you call it done

- [ ] Icons only on slides where they help; at most six per slide
- [ ] One style across the deck; the same concept uses the same icon
- [ ] Same size and baseline within each group; aspect ratio locked
- [ ] Readable on the slide background, including dark slides
- [ ] Files at least twice the display size, saved with the deck
- [ ] Alt text set, or marked decorative
- [ ] Every icon is licensed for this use
