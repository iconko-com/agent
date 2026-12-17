---
name: product-page-icons
description: "Add icons to online store and product pages: feature and benefit rows, trust and guarantee badges (free shipping, returns, secure checkout), how-it-works steps, ingredient or material callouts, comparison tables and category tiles, for Shopify, WooCommerce, Etsy, Amazon listings and custom stores. Use whenever you build, edit or review a product page, collection page, store home page or listing that needs icons: choose one clear icon per benefit, keep them small and consistent near the price and buy button, size them for phones, and use only licensed images. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for product pages

Shoppers look for the same few answers before they buy: what is it, why this one, how fast does it arrive, can I return it. A short row of clear icons answers those questions at a glance, right next to the buy button. Use these steps whenever you add icons to product pages you are making or editing.

## 1. Know where icons help on a store

| Place | Icons | Notes |
| --- | --- | --- |
| Under the price and buy button | 3–4 trust icons: shipping, returns, secure checkout, guarantee | Small and calm; they reassure, they don't sell. |
| Benefit or feature row | 3–6 icons, one per benefit | The main use; plain benefit words under each. |
| How it works | 3–4 numbered steps | One icon per step. |
| Ingredients, materials, specs | one icon per callout | Only for the few that matter most. |
| Category tiles on the store home | one icon per category | Same size and background for every tile. |
| Marketplace listing images (Amazon, Etsy) | icons inside the listing's infographic images | The image itself is the canvas: see sizes below. |

## 2. One benefit, one icon

- Write each benefit in the shopper's words ("Ships in 24 hours", "30-day returns"), then choose the icon.
- Use the same icon for the same promise everywhere in the store (product pages, cart, checkout, emails).
- Put trust icons close to the buy button; put benefit rows right below the product photos.
- Don't let icons compete with product photos: product photos stay the biggest thing on the page.
- Avoid icons for claims you can't back up; only promise what the store really offers.

## 3. Size icons so they read

| Use | Display size |
| --- | --- |
| Trust icons near the buy button | 28–40 px |
| Benefit or feature row | 48–72 px |
| How-it-works steps | 64–96 px |
| Category tiles | 80–120 px |
| Icons inside a 2000 × 2000 listing image | 260–400 px |

Check every row on a phone first: three icons per row usually fits, four only if the labels are short.

- Keep the aspect ratio locked; never stretch or squash an icon.
- Leave clear space around each icon, at least a quarter of its size.
- Don't add outlines, extra drop shadows or recolouring to 3D icons; they already have their own lighting.

## 4. One style throughout

- Use one icon family across the whole store: all 3D, not mixed with the theme's default flat icons.
- Keep size, spacing and label style the same in every row and on every product page.
- Match the store's brand colours with the backgrounds behind icons, not by recolouring the icons.

## 5. Build and export

- Save icons into the store's assets or image library with clear names ("free-shipping", "easy-returns") and reuse them, rather than uploading copies per product.
- Shopify: add them through the theme's icon-with-text or multicolumn blocks, or the theme's assets folder for coded sections. Set the image size the block expects.
- Marketplace listing images: build them at the marketplace's recommended size (usually 2000 × 2000), with the product as the main subject and icons as supporting callouts.
- Compress icons; product pages already carry heavy photos, and slow pages lose sales.

## 6. Accessibility

- Icons next to their benefit text are decorative: give them empty alt text so screen readers don't repeat the label.
- Category tiles and image-only badges need alt text that says what they are ("Free shipping").
- Keep labels as real text, not baked into the image, so they can be translated and read aloud.

## 7. Only licensed images

Only use an icon if the person is licensed to use it on online stores, product pages and marketplace listings. Preview or watermarked images from icon sites are not licensed for real work. If you can't confirm a license, say so and leave a clearly marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`, `list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one consistent style, including shopping, delivery, payment and product categories, licensed for commercial use with no attribution:

1. Write down each idea that needs an icon, in two or three words.
2. Call `search_icons` for each idea (`list_categories` helps to browse) and choose one result per idea, keeping the set consistent. Show the person the chosen set (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs and save each full-quality 1024 px PNG with the work, named after its idea.
4. Previews from `search_icons` are for choosing only. If `get_hd_icons` reports that full-quality icons aren't available on the person's account, tell them so plainly, and use clearly marked placeholders where the icons will go.

## Before you call it done

- [ ] Trust icons next to the buy button
- [ ] One benefit per icon, in the shopper's words
- [ ] Same icon for the same promise across the store
- [ ] Sizes checked on a phone
- [ ] Product photos stay the main thing on the page
- [ ] Labels as real text; alt text set where needed
- [ ] Every icon is licensed for this use
