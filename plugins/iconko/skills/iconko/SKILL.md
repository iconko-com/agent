---
name: iconko
description: 'Find and use ICONKO 3D icons in what you build. Use when the person asks for 3D icons, wants icons for a landing page, app, deck, document or design, mentions ICONKO, or when a page you are building needs a consistent set of icons: search the ICONKO library, show options, and put full-quality licensed icons into the work with get_hd_icons.'
license: MIT
---

# ICONKO

ICONKO is a library of 13,000+ 3D icons in one consistent style (soft,
rendered, transparent PNGs) across 28 categories. This skill uses the
ICONKO MCP tools:

- `search_icons`: find icons by keyword, optionally in one category
- `get_icon`: details for one icon, a larger preview and related icons
- `list_categories`: every category and how many icons it has
- `get_hd_icons`: full-quality 1024 px files licensed for commercial use

All four need the person's ICONKO account with a plan.

For how to place, size and describe icons, also follow the `3d-icons`
skill.

## If the tools aren't connected

Tell the person they can add ICONKO to their app (in Claude: open
ICONKO in the connector directory and click **Connect**; in other apps
add the server `https://iconko.com/mcp`). It needs an ICONKO account
with a plan. Meanwhile, keep building with placeholders sized for the icons
and say where each icon will go.

## 1. Search

- Search for the **thing**, not the page: for a pricing section search
  `coin`, `rocket`, `crown`, not `pricing icons`.
- Try two or three words per idea when the first search is thin, and
  synonyms (`car`, `vehicle`, `taxi`).
- Use `list_categories` to browse when the idea is broad (food,
  finance, travel), then search inside a category.
- For a set of features, find one icon per feature and keep them in a
  similar colour range so the group looks planned.

## 2. Show options

Previews (`preview_url`) are for choosing only. Show the person a few
candidates with their names, or pick the best match and say which ones
you chose and why. Don't put preview images into the finished work:
they are not licensed for use outside iconko.com.

## 3. Get the full-quality files

Call `get_hd_icons` with the chosen slugs (up to 20 per call). It
returns 1024 px transparent PNG URLs that are licensed for the person's
commercial projects under their plan.

- **Web projects:** download each file into the project (for example
  `public/icons/<slug>.png`) and reference it locally. Resize to about
  twice the display size if the project has an image pipeline.
- **Slides, documents and designs:** use the URL as the image source,
  or download and embed the file.
- **If downloading is blocked** (some apps' workspaces can't reach
  iconko.com): don't stop, and don't fall back to the previews. Use each
  `hd_url` directly as the image source, and tell the person they can
  allow `iconko.com` in their app's network settings (in Claude:
  Settings → Capabilities) if they want the files saved into the work.
- The links work for about a year. For anything permanent, save the
  file rather than hot-linking.

## 4. When the person has no plan

If the ICONKO tools ask the person to sign in, ask them to sign in when
their app prompts (in Claude Code: `/mcp` → iconko → **Authenticate**).
If a tool says they don't have a plan:

- Tell them plainly what the tool result says, and pass on the link it
  returns, if any.
- Don't fall back to the preview images, screenshots or icons copied
  from elsewhere.
- Finish the rest of the work with clearly marked placeholders, and
  list the icon slugs you chose so they can drop the files in later.

## License in brief

Icons from `get_hd_icons` can be used in the person's own end products,
such as websites, apps, presentations, documents, ads and client work.
They can't be used in a logo or brand mark, redistributed on their own
or as a pack, or used to train AI models. The full terms are at
https://iconko.com/license.
