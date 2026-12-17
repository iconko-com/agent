---
name: docs-icons
description: "Add icons to GitHub READMEs, documentation sites (Docusaurus, Mintlify, VitePress, MkDocs, Nextra, Starlight), changelogs, release notes and developer landing pages: a feature grid with one icon per feature, section icons in navigation, icons for callouts and release note categories, sizes that render well on GitHub in light and dark mode, images stored in the repository, alt text, and licensed images only. Use whenever you write, restructure or review project documentation that needs icons. Uses the ICONKO tools for full-quality 3D icons when they are connected."
license: MIT
---

# Icons for READMEs and documentation

Developers decide in seconds whether a project is worth their time. A clear feature grid with one icon per feature, at the top of a README or docs home, shows what the project does faster than paragraphs of text. Use these steps whenever you add icons to READMEs and documentation you are making or editing.

## 1. Know where docs render

| Place | What renders | Notes |
| --- | --- | --- |
| GitHub README | Markdown plus a small set of HTML (img with width, height, align; tables) | No CSS. Light and dark themes. Content column about 900 px wide. |
| Documentation sites | MDX or Markdown with the site's components | Most have card or feature-grid components that take an icon. |
| Changelogs and release notes | Markdown | Icons for categories only (new, improved, fixed). |
| Package registry pages | Usually the README | Keep the README's top section self-contained. |

## 2. Icons for features and sections

- **Feature grid**: three to six features, one icon each, with a bold name and one line of text. Put it right after the one-line description at the top.
- **Docs navigation**: an icon per top-level section (Getting started, Guides, API reference), none deeper.
- **Callouts**: keep the docs framework's own note and warning icons; don't replace them.
- **Release notes**: one icon per category, the same in every release.
- Don't put icons beside every heading; they lose meaning fast.

## 3. Size icons so they read

| Use | Display size |
| --- | --- |
| Project logo or hero icon at the top of a README | 96–160 px |
| Feature grid icon | 48–64 px |
| Docs sidebar or section icon | 20–28 px |
| Release note category icon | 20–24 px |

In a GitHub README, set the size with the img tag's width and height attributes; Markdown image syntax can't size images. Save files at twice the display size for sharp rendering.

- Keep the aspect ratio locked; never stretch or squash an icon.
- Leave clear space around each icon, at least a quarter of its size.
- Don't add outlines, extra drop shadows or recolouring to 3D icons; they already have their own lighting.

## 4. One style throughout

- One icon family across the README, docs site and project website: all 3D, not mixed with emoji or the framework's default icon set for features.
- Same icon for the same concept in the README and in the docs.
- Feature grid icons the same size and on the same row height.

## 5. Build and export

- Store icons in the repository (for example a docs assets or images folder) and reference them with relative paths, so they show on GitHub, forks and offline copies, and never break when a host changes.
- Save PNG with transparency at 2x display size, and compress them to keep the repository small.
- Check the README in GitHub's light and dark themes: transparent 3D icons usually work on both; if one disappears, place it on a soft rounded panel.
- Docs sites: use the framework's static assets folder and its card or feature component, passing the icon's path.

## 6. Accessibility

- Give feature grid icons empty alt text when the feature name sits right next to them; give a logo or hero icon its project name.
- Never put words inside images; keep feature names and descriptions as real text so they're searchable and translatable.
- Keep the README readable with images off: headings and text must carry the meaning.

## 7. Only licensed images

Only use an icon if the person is licensed to use it in open-source and commercial project documentation. Preview or watermarked images from icon sites are not licensed for real work. If you can't confirm a license, say so and leave a clearly marked placeholder instead.

## 8. Using ICONKO

If the ICONKO tools are available (`search_icons`, `get_icon`, `list_categories`, `get_hd_icons`), they give 13,000+ 3D icons in one consistent style, with technology, data, security and development categories, licensed for commercial use with no attribution:

1. Write down each idea that needs an icon, in two or three words.
2. Call `search_icons` for each idea (`list_categories` helps to browse) and choose one result per idea, keeping the set consistent. Show the person the chosen set (names and previews) if they want to approve it first.
3. Call `get_hd_icons` once with all chosen slugs and save each full-quality 1024 px PNG with the work, named after its idea.
4. Previews from `search_icons` are for choosing only. If `get_hd_icons` reports that full-quality icons aren't available on the person's account, tell them so plainly, and use clearly marked placeholders where the icons will go.

## Before you call it done

- [ ] Feature grid near the top: one icon per feature
- [ ] Icons only for features, top-level sections and release categories
- [ ] Sized with width and height for GitHub
- [ ] Icons stored in the repository with relative paths
- [ ] Checked in GitHub's light and dark themes
- [ ] Feature names as real text; alt text set
- [ ] Every icon is licensed for this use
