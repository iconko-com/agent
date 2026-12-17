---
name: print-icons
description: "Add icons to flyers, posters, restaurant and cafe menus, event programs, brochures, signs, business cards and other printed or printable materials: the right paper sizes, bleed and safe margins, one hero icon or one icon per item or section, sizes that read from across a room, 300 dpi images, print-ready PDF export, and licensed images only. Use whenever you design or review something meant to be printed or shown as a poster or menu that needs icons or small 3D illustrations. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for flyers, posters and menus

Printed things are seen from a distance and in a hurry: on a wall, a counter or a table. A bold 3D icon makes a poster readable from across the room and helps people find their way around a menu, as long as it prints sharp and doesn't crowd the page. Use these steps whenever you add icons to flyers, posters and menus you are making or editing.

## 1. Start from the paper

| Item | Size | Notes |
| --- | --- | --- |
| Flyer | A5 (148 × 210 mm) or US half letter | The most common handout. |
| Poster | A3 (297 × 420 mm), A2, or 18 × 24 in | Viewed from 1–3 metres. |
| Menu | A4 or US Letter, or a tall 4 × 11 in card | One or two sides; folded menus have panels. |
| Event program, brochure | A4 folded to A5, or tri-fold Letter | Plan icons per panel. |
| Business card | 85 × 55 mm or 3.5 × 2 in | A single small icon at most. |

Add 3 mm (1/8 in) of bleed on every side for anything that touches the edge, and keep text and icons at least 5 mm inside the trim.

## 2. One clear message

- **Posters and flyers**: one big hero icon that shows what it's about, a short headline, and the key details (when, where, how). Avoid scattering small icons.
- **Menus**: an icon per section (starters, mains, desserts, drinks), and small icons for dietary labels (vegetarian, vegan, spicy, gluten-free) with a key at the bottom.
- **Event programs**: one icon per session type or activity, used consistently.
- **Brochures**: one icon per panel's main point.
- Keep the details (dates, prices, addresses) as text, never in the image.

## 3. Size icons so they read

| Use | Printed size |
| --- | --- |
| Hero icon on an A3 poster | 120–180 mm |
| Hero icon on an A5 flyer | 50–80 mm |
| Menu section icon | 12–20 mm |
| Dietary label icon | 4–6 mm (pick very simple icons) |
| Brochure panel icon | 20–30 mm |

The image needs about 120 px per centimetre at its printed size (300 dpi): a 1024 px icon prints sharply up to about 85 mm. For bigger heroes, check with the print shop; posters viewed from a distance can go down to 150 dpi (60 px per cm).

- Keep the aspect ratio locked; never stretch or squash an icon.
- Leave clear space around each icon, at least a quarter of its size.
- Don't add outlines, extra drop shadows or recolouring to 3D icons; they already have their own lighting.

## 4. One style throughout

- One icon family on the whole piece and across a set (the menu, its table cards and the window poster).
- Same icon for the same section or label every time.
- Use high-contrast backgrounds; printed colours look darker and flatter than on screen.

## 5. Build and export

- Build the design at the final paper size including bleed, in a tool that exports print PDFs; for HTML, set the page size and bleed in the print styles.
- Export a print-ready PDF: fonts embedded, images at full resolution (no downsampling below 300 dpi), crop marks and bleed if the print shop asks for them.
- Ask the print shop if they need CMYK; vivid 3D icon colours can shift, so request a proof for large runs.
- Keep the source file and the icon folder together for reprints and price changes.

## 6. Accessibility

- Keep text large: at least 10 pt on menus, 24 pt for poster details, 60 pt and up for poster headlines.
- Don't rely on icon colour alone for dietary labels; use a letter or the label's name too, and include a key.
- If the menu or flyer is also shared online, give the digital version real text and alt text.

## 7. Only licensed images

Only use an icon if the person is licensed to use it in printed materials, including menus, posters and client work. Preview or watermarked images from icon sites are not licensed for real work. If you can't confirm a license, say so and leave a clearly marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`, `list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one consistent style, with large food, drink, event and travel categories, licensed for commercial use with no attribution:

1. Write down each idea that needs an icon, in two or three words.
2. Call `search_icons` for each idea (`list_categories` helps to browse) and choose one result per idea, keeping the set consistent. Show the person the chosen set (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs and save each full-quality 1024 px PNG with the work, named after its idea.
4. Previews from `search_icons` are for choosing only. If `get_hd_icons` reports that full-quality icons aren't available on the person's account, tell them so plainly, and use clearly marked placeholders where the icons will go.

## Before you call it done

- [ ] Final paper size with bleed and safe margins
- [ ] One hero icon on posters and flyers; icons per section on menus
- [ ] Image resolution enough for the printed size
- [ ] Details as real text, large enough to read
- [ ] Dietary labels explained in a key
- [ ] Print-ready PDF without downsampling
- [ ] Every icon is licensed for this use
