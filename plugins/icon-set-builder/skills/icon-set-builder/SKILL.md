---
name: icon-set-builder
description: "Plan and build a consistent icon set for a product, app, website or brand: work out every place icons are needed (navigation, features, empty states, onboarding, marketing, emails, social), choose one matching icon per idea with no duplicates or clashes, name them, save them in the sizes and formats the project uses, and keep an index so the set stays consistent as it grows. Use whenever someone asks for an icon set, icon library, icon pack or the icons for a product or design system. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for icon sets

Icons picked one at a time end up mixed: two different rockets for the same idea, flat icons next to 3D ones, sizes that don't match. Planning the whole set first gives a product one visual language that people learn and recognise. Use these steps whenever you add icons to icon sets you are making or editing.

## 1. Inventory every place icons are needed

Before choosing any icon, list where icons will appear. Read the product (its pages, screens, navigation, copy and marketing) and fill in a table like this:

| Area | Examples | Typical count |
| --- | --- | --- |
| Navigation and tabs | home, search, saved, profile, settings | 4–6 |
| Features | one per feature or benefit | 6–12 |
| Empty states and onboarding | no results, all done, welcome, permissions | 3–6 |
| Status and feedback | success, warning, error, offline | 3–4 |
| Marketing | hero, pricing tiers, testimonials, FAQ | 4–8 |
| Emails and notifications | welcome, receipt, reminder | 3–5 |

Merge ideas that mean the same thing (one icon for "saved" whether it's in the nav or an empty state). Aim for the smallest set that covers everything; 20–40 icons is typical for a product.

## 2. One idea, one icon, one name

- Write each idea as two or three plain words ("secure payment", "team invite").
- Give every idea exactly one icon, and never use the same icon for two different ideas.
- Name each icon after its idea, not its picture: "secure-payment", not "padlock-gold". Names stay stable if the picture changes.
- Prefer literal, everyday objects people recognise quickly; avoid abstract shapes for important actions.
- Mark each icon's role (navigation, feature, status, marketing) so people know where it belongs.

## 3. Size icons so they read

| Role | Display size | File to keep |
| --- | --- | --- |
| Navigation and tabs | 24–32 px | 64 and 96 px PNG (2x and 3x) |
| Feature cards and lists | 48–96 px | 192 px PNG |
| Empty states, onboarding, success | 120–200 px | 400 px PNG |
| Marketing heroes | 240–480 px | the full 1024 px PNG |

Detailed 3D icons are best at 40 px and up. For tiny navigation icons, check each one at its real size; pick the simplest, clearest objects for that role.

- Keep the aspect ratio locked; never stretch or squash an icon.
- Leave clear space around each icon, at least a quarter of its size.
- Don't add outlines, extra drop shadows or recolouring to 3D icons; they already have their own lighting.

## 4. One style throughout

- Use one icon family for the whole set: all 3D, in one lighting and colour style. Don't mix 3D with flat, outline or emoji icons.
- Check the set side by side as a grid before saving anything; remove any icon that looks heavier, brighter or more detailed than the rest.
- Use colour consistently: if blue means information and green means success, keep it that way across the set.
- When the set grows later, pick new icons by comparing them with the existing grid.

## 5. Build and export

- Keep one folder for the set, with one subfolder per size, and every file named after its idea.
- Keep the full-quality 1024 px original of every icon; make smaller sizes from it, never the other way round.
- Write an index (a Markdown table or the project's design tokens) listing each icon's name, idea, role, the sizes saved, and the source.
- In code projects, add a single component or helper that shows an icon by name, so the rest of the code never repeats file paths.

## 6. Accessibility

- Give every icon a default alt text in the index ("Secure payment"); icons next to a visible label are decorative and get empty alt text.
- Never rely on an icon alone for an important action; pair it with a label or an accessible name.
- Keep enough contrast between each icon and the backgrounds it will sit on, in light and dark themes.

## 7. Only licensed images

Only use an icon if the person is licensed to use it across the product, its marketing and its client work. Preview or watermarked images from icon sites are not licensed for real work. If you can't confirm a license, say so and leave a clearly marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`, `list_categories`, `get_hd_icons`), they give 13,000+ 3D icons from one library in one consistent style, which is exactly what a set needs, licensed for commercial use with no attribution:

1. Write down each idea that needs an icon, in two or three words.
2. Call `search_icons` for each idea (`list_categories` helps to browse) and choose one result per idea, keeping the set consistent. Show the person the chosen set (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs and save each full-quality 1024 px PNG with the work, named after its idea.
4. Previews from `search_icons` are for choosing only. If `get_hd_icons` reports that full-quality icons aren't available on the person's account, tell them so plainly, and use clearly marked placeholders where the icons will go.

## Before you call it done

- [ ] Every place icons appear is in the inventory
- [ ] One icon per idea, no duplicates, no clashes
- [ ] Names describe ideas, not pictures
- [ ] One style across the whole set, checked side by side
- [ ] Every size the product needs is saved
- [ ] Index written with names, roles and alt text
- [ ] Every icon is licensed for this use
