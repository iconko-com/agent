---
name: website-icons
description: 'Add icons to websites, landing pages and app screens: hero sections, feature grids, how-it-works steps, pricing, onboarding, empty states, error pages and emails, in HTML, React, Next.js, Vue, Svelte, Tailwind or mobile apps. Use whenever a site or app you are building or editing needs icons or small illustrations: choose where they help, size them per breakpoint, add them to the project as local assets with correct markup, keep pages fast and accessible, and only use licensed images. Uses the ICONKO tools for full-quality 3D icons when they are connected.'
license: MIT
---

# Icons for websites and apps

Icons on a page should help people scan it and understand it faster.
Follow these steps whenever you add icons to a website, landing page or
app screen.

## 1. Put icons where they help

Good places for 3D icons on a site or in an app:

- **Feature or benefit grid**: three, four or six short items, one icon
  each.
- **How it works**: one icon per step, in order.
- **Hero section**: at most one large icon or a small cluster, next to
  the headline, never behind it.
- **Pricing**: one icon per plan, optional, all from the same family.
- **Onboarding, empty states, success and error pages**: one friendly
  icon that matches the message ("No saved items yet" with a heart).
- **Emails**: one icon at the top, as a hosted image.

Keep them out of navigation bars, form fields, dense tables and body
text, where small line icons or no icons work better. Never rely on an
icon alone to carry meaning; pair it with a visible label.

## 2. One style per page

- Use one icon family for a page or a whole product: all 3D, or all
  flat, or all line icons. Don't mix 3D icons with line icons in the
  same section.
- Same angle, lighting and level of detail within a section.
- Same concept, same icon across the site.

## 3. Size them per breakpoint

| Use | Phone | Desktop |
| --- | --- | --- |
| Hero icon | 160–200 px | 280–360 px |
| Feature grid / steps | 64–80 px | 96–128 px |
| Pricing plan | 56–64 px | 72–88 px |
| Empty state / error page | 120–160 px | 160–200 px |
| Inline with a heading | 32–40 px | 40–48 px |

- Every icon in a group has the same size and is aligned the same way
  (centred above text in grids, left of the heading in lists).
- Give the icon space: at least a quarter of its size before the text.
- On phones, grids usually become one or two columns; keep the icons
  the same size within the new layout.

## 4. Add the files to the project

- Save each icon into the project's static assets folder (the public
  folder in Next.js, Vite or Astro, the static folder in SvelteKit, the
  assets folder in mobile apps) with a clear file name such as
  rocket.png. Reference that local file.
- Don't load icon files from another site's servers in production:
  remote images can disappear, and they slow the page down.
- Use files at about twice the largest displayed size (a 256 px icon
  for a 128 px slot). It's fine to resize full-quality PNGs down, or to
  convert them to WebP or AVIF, to keep pages light; keep the
  transparent background.

## 5. Write the markup right

Always set width, height and alt text, so the layout doesn't jump and
screen readers get the right message.

```html
<img src="/icons/rocket.png" alt="" width="112" height="112"
     loading="lazy" decoding="async" class="feature-icon">
```

- **Alt text**: if the label next to the icon already says it
  ("Fast launch"), the icon is decorative: use `alt=""`. If the icon
  is the only picture of an idea, describe the idea, not the drawing:
  `alt="Launch"`.
- **Lazy loading**: `loading="lazy"` for everything below the first
  screen. For a hero icon in the first screen, don't lazy-load it; in
  plain HTML add `fetchpriority="high"`.
- **Next.js**: use `next/image` with `width`, `height` and `alt`; add
  `priority` only for the hero icon.
- **React Native / Flutter / Swift**: bundle the PNGs at 2x and 3x
  and give the image an accessibility label, or mark it as decorative.
- **Dark mode**: check every icon on the dark background. If shadows
  inside an icon disappear, place the group on a slightly lighter
  surface rather than recolouring the icons.
- **Emails**: use full addresses of images hosted on the person's own
  site or email platform, with `width`, `height` and `alt`, because
  email clients block local files.

## 6. Keep the page fast

- Each icon should usually be under 40 KB after resizing; a feature
  grid of six icons shouldn't add more than about 200 KB.
- Don't load icons that are hidden on the current breakpoint.
- Don't use one giant sprite of full-size PNGs.

## 7. Only licensed images

Only add icons the person is licensed to use on this site or app.
Preview, watermarked or "for evaluation" images are not licensed for
production. If you can't confirm a license, say so and use a clearly
marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`,
`list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one
consistent style:

1. List the sections and items that get an icon, each as a short idea
   ("fast setup", "secure payments", "24/7 support").
2. Call `search_icons` for each idea and pick one consistent set. Show
   the person the set (names and previews) if they want to choose.
3. Call `get_hd_icons` once with all chosen slugs. Save each file
   into the project's assets folder, resize or convert as needed, and
   reference the local files. Don't point the page at the full-quality
   images on ICONKO; they belong to the person's account.
4. Previews from `search_icons` are for choosing only. If
   `get_hd_icons` reports that full-quality icons aren't available on the
   person's account, tell them so, and build the page with
   marked placeholders of the right size where the icons will go.

## Before you call it done

- [ ] Icons only where they help; none carries meaning alone
- [ ] One style per page; same size and alignment within each group
- [ ] Sizes checked at phone and desktop widths, and in dark mode
- [ ] Files stored in the project, sized about 2x, transparent
- [ ] `width`, `height` and `alt` on every icon; lazy below the fold
- [ ] Every icon is licensed for this site or app
