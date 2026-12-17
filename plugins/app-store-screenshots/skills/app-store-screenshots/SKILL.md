---
name: app-store-screenshots
description: "Add icons to App Store and Google Play screenshots and other app store graphics: feature callouts, benefit headlines, the first three screenshots that sell the app, the Google Play feature graphic and in-app promotional images. Use whenever you design, build or review store screenshots for an iOS or Android app: pick the right canvas sizes, give each screenshot one benefit and one icon, keep icons readable at store thumbnail size, keep one style across the set, export the exact sizes the stores accept, and only use licensed images. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for store screenshots

Most people decide on an app from the first two or three screenshots, often without opening the listing. A clear benefit headline with one bold 3D icon tells them what the app does before they read anything else. Use these steps whenever you add icons to store screenshots you are making or editing.

## 1. Start from the store's sizes

| Store and format | Canvas (px, portrait) | Notes |
| --- | --- | --- |
| App Store, iPhone 6.9 inch | 1320 × 2868 | The main size; Apple scales it down for smaller phones. 1290 × 2796 also works. |
| App Store, iPhone 6.5 inch | 1284 × 2778 | Only needed if you don't supply 6.9 inch. |
| App Store, iPad 13 inch | 2064 × 2752 | Needed if the app runs on iPad. |
| Google Play, phone | 1080 × 1920 | 9:16; between 320 and 3840 px on each side. |
| Google Play, feature graphic | 1024 × 500 | Shown at the top of the listing; keep text and icons central. |

Both stores show up to ten screenshots; the first three appear in search results, so they carry the message. Keep about 6% of the width as margin on every side, and keep icons and text clear of where a device frame or the status bar sits.

## 2. One benefit, one icon per screenshot

- **Screenshot 1**: the main promise of the app in a few words, with the biggest icon or the app's best screen.
- **Screenshots 2 and 3**: the next two reasons to get the app, one per screenshot, each with its own icon above or beside the headline.
- **Later screenshots**: one feature each; an icon per feature callout, never several icons crowding one headline.
- **Panoramic sets** (one image spread across screenshots): keep each screenshot readable on its own, with its icon fully inside its own frame.
- Put the icon next to the headline, not on top of the app screen, so it doesn't hide what the app looks like.

## 3. Size icons so they read

| Use | Size on a 1320 px wide canvas |
| --- | --- |
| Hero icon on the first screenshot | 420–560 px |
| Icon beside or above a headline | 260–360 px |
| Small icons in a feature list (3–4 items) | 160–220 px |
| Icon on the 1024 × 500 feature graphic | 220–300 px tall |

For a 1080 px wide Google Play canvas, multiply by 0.8. Check the set at search-result size: shrink each screenshot to about 200 px wide. If you can't tell what an icon is, make it bigger or pick a simpler one.

- Keep the aspect ratio locked; never stretch or squash an icon.
- Leave clear space around each icon, at least a quarter of its size.
- Don't add outlines, extra drop shadows or recolouring to 3D icons; they already have their own lighting.

## 4. One style throughout

- Use one icon family for the whole set: all 3D, not mixed with flat icons or emoji.
- Use the same icon for the same feature in every screenshot and in the feature graphic.
- Keep headline position, icon size and background style the same across the set, so it reads as one story when people swipe.
- Match the icon colours to the app's brand colours where you can; use the background to make the icon stand out.

## 5. Build and export

- Export each screenshot at the exact size for its store, as PNG or JPG without transparency (the App Store rejects images with an alpha channel; flatten onto the background).
- Name the files in the order they should appear (01, 02, 03…) and keep one folder per store and device size.
- If you build the screenshots in HTML or SVG, set the page to the exact canvas size and render at 1x for the final file; check that text is crisp.
- Keep the source (design file, HTML or script) and the icon files together so the set can be updated with the next release.

## 6. Accessibility

- Write a short description of each screenshot for the person's records and for any localisation team: the headline and what the icon shows.
- Keep headline text at least 64 px tall on a 1320 px canvas, with strong contrast; many people look at store listings on small phones.
- Localised sets: keep the same icon for each feature in every language, and leave room for longer headlines.

## 7. Only licensed images

Only use an icon if the person is licensed to use it in app store screenshots and store listings. Preview or watermarked images from icon sites are not licensed for real work. If you can't confirm a license, say so and leave a clearly marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`, `list_categories`, `get_hd_icons`), they give 13,000+ 3D icons which suits store screenshots well: one consistent style across the set, and transparent backgrounds that sit on any colour, licensed for commercial use with no attribution:

1. Write down each idea that needs an icon, in two or three words.
2. Call `search_icons` for each idea (`list_categories` helps to browse) and choose one result per idea, keeping the set consistent. Show the person the chosen set (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs and save each full-quality 1024 px PNG with the work, named after its idea.
4. Previews from `search_icons` are for choosing only. If `get_hd_icons` reports that full-quality icons aren't available on the person's account, tell them so plainly, and use clearly marked placeholders where the icons will go.

## Before you call it done

- [ ] Exact canvas sizes for each store and device
- [ ] First three screenshots carry the main benefits
- [ ] One benefit and one main icon per screenshot
- [ ] Icons recognisable at search-result size
- [ ] One icon style across the set and the feature graphic
- [ ] Exported without transparency, in order
- [ ] Every icon is licensed for store listings
