---
name: social-media-icons
description: "Add icons to social media graphics: Instagram posts, carousels and stories, LinkedIn posts and carousels, X posts, Facebook posts, Pinterest pins, TikTok and Reels covers, and YouTube thumbnails. Use whenever you design or build a social post, carousel, story, thumbnail, cover, banner or ad creative and it needs icons or small 3D illustrations: pick the right canvas size, give each slide one clear icon, keep it readable on a phone and clear of the app's buttons, keep one style across a carousel or campaign, export sharp files, write alt text, and only use licensed images. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for social media graphics

People scroll past a post in about a second. A bold 3D icon gives the
post one thing to look at and says what it is about before anyone reads
the text. Use these steps whenever you add icons to a social graphic
you are making or editing.

## 1. Start from the right canvas

Make the graphic at the platform's size, not a resized copy of another
one:

| Format | Canvas (px) | Notes |
| --- | --- | --- |
| Instagram feed post / carousel slide | 1080 × 1350 (4:5) | Takes the most room in the feed. 1080 × 1080 also works. |
| Instagram or Facebook story, Reels or TikTok cover | 1080 × 1920 (9:16) | Keep the top 250 px and bottom 340 px clear of text and icons. |
| LinkedIn feed image | 1200 × 1200 or 1080 × 1350 | Square or portrait stands out more than wide. |
| LinkedIn carousel (document post) | 1080 × 1350 per page | Exported as one PDF, one page per slide. |
| X post image | 1600 × 900 (16:9) | The preview can crop the edges; keep the icon central. |
| Facebook feed post | 1080 × 1350 or 1080 × 1080 | |
| Pinterest pin | 1000 × 1500 (2:3) | |
| YouTube thumbnail | 1280 × 720 (16:9) | Must still read at phone-list size. |

Keep about 80 px of margin on every side of a feed post, and more on
stories and covers, where the app's buttons and captions sit on top of
the image.

## 2. One idea, one icon

- **Single post**: one large hero icon that shows the topic, plus a
  short headline. Don't scatter several small icons around it.
- **Carousel**: one idea per slide and one icon per slide, in the same
  spot and the same size on every content slide. The cover slide gets
  the biggest icon and the hook; the last slide gets the call to action.
- **Tips and list posts** ("5 ways to…"): one icon per tip, numbered,
  either one tip per carousel slide or at most four on a single image.
- **Thumbnail or cover**: one icon, big, next to three to five words of
  large text. Faces and icons both work; don't add a third subject.
- **Quote or announcement post**: a single small icon as an accent is
  enough, or none.

## 3. Size so it reads on a phone

On a phone the whole 1080 px post is about the width of a thumb, so
icons need to be big:

| Use | Size on a 1080 px wide canvas |
| --- | --- |
| Hero icon on a post, cover or carousel cover | 400–600 px |
| Icon on a carousel content slide | 260–360 px |
| Icon per item in a 2–4 item grid | 200–260 px |
| Small accent next to a headline | 120–160 px |
| Hero icon on a 1280 × 720 thumbnail | 380–480 px tall |

- Leave a clear gap between the icon and the text, at least a quarter
  of the icon's size.
- Keep the aspect ratio locked; never stretch or squash an icon.
- Check the result at phone size: shrink the whole graphic to about
  360 px wide (or 320 px for a thumbnail). If you can't tell what the
  icon is, make it bigger or pick a simpler one.

## 4. Contrast and background

- 3D icons with transparent backgrounds look best on a solid colour or
  a soft gradient. Pick a background colour that contrasts with the
  icon's main colour (a blue icon on a warm yellow or coral background,
  for example).
- Avoid busy photo backgrounds behind an icon; if there is a photo, put
  the icon on a plain panel or keep the photo to one side.
- Don't add outlines, extra drop shadows or recolouring to 3D icons;
  they already have their own lighting. A soft, large shadow underneath
  is the most you need.
- Keep text readable: headlines of at least 64 px on a 1080 px canvas
  (48 px for body lines), in a colour with strong contrast.

## 5. One style per carousel and campaign

- Use one icon family for the whole carousel or campaign: all 3D, not
  3D mixed with flat icons or emoji.
- Use the same icon for the same idea every time it appears, across
  posts too, so the brand looks consistent week to week.
- Keep the same background colours, icon size and position across the
  slides of a carousel. Pick every icon for the set before placing any.

## 6. Build and export sharp files

- If you build the graphic in HTML or SVG, set the page to the exact
  canvas size and render it at 2x device scale, then save a PNG at the
  canvas size or larger.
- Use icon files at least as big as they appear; a 1024 px PNG covers
  every size in the tables above.
- Save PNG for graphics with text and icons (sharper than JPG). Keep
  each file under the platform's size limit; most accept up to 8–10 MB.
- **LinkedIn carousels**: export one PDF with one page per slide, all
  pages the same size.
- **Instagram carousels**: export one PNG per slide, numbered in order
  (01, 02, …), all the same size.
- Keep the source (the HTML, design file or script) and the icon files
  together in one folder so the post can be edited later.

## 7. Alt text and captions

- Write alt text for each image that says what the post shows and what
  the text says: "Carousel slide 2: rocket icon, 'Launch in one week'".
  Most platforms have an alt text field when posting; give the person
  the alt text for each image.
- Don't describe the icon in the caption; the caption is for the
  message and the call to action.

## 8. Only licensed images

Only use an icon if the person is licensed to use it in social posts
and, if it's an ad, in advertising. Preview or watermarked images from
icon sites are not licensed for use in a post. If you can't confirm a
license, say so and leave a clearly marked placeholder instead.

## 9. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`,
`list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one
consistent style, which suits social graphics well, and their license
covers social posts and ads:

1. Write down the idea of each post or slide that gets an icon, in two
   or three words.
2. Call `search_icons` for each idea and choose one result per post or
   slide, keeping the set consistent. Show the person the chosen set
   (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs. Save each
   full-quality PNG into the post's folder and use it in the graphic,
   and use the icon names in the alt text.
4. Previews from `search_icons` are for choosing only. If
   `get_hd_icons` reports that full-quality icons aren't available on
   the person's account, tell them so, and build the graphics with
   marked placeholders where the icons will go.

## Before you call it done

- [ ] Canvas is the platform's size; nothing important in the cropped
      or covered areas
- [ ] One idea and one main icon per post or slide
- [ ] Icons big enough to recognise at phone size
- [ ] Strong contrast with the background; text readable
- [ ] One icon style across the carousel or campaign
- [ ] Exported sharp, in the right format (PNG per slide, or one PDF
      for a LinkedIn carousel)
- [ ] Alt text written for each image
- [ ] Every icon is licensed for this use
