<p align="center">
  <img src="assets/logo.svg" alt="ICONKO" width="72" height="72">
</p>

<h1 align="center">ICONKO: 3D icons for AI agents</h1>

<p align="center">
  Search 13,000+ 3D icons from Claude, Claude Code, Cursor, Codex, GitHub Copilot
  and any MCP client, and put full-quality, licensed icons straight into the
  pages, apps, slides and documents your agent makes.
</p>

<p align="center">
  <strong>13,000+ 3D icons</strong> ·
  <strong>28 categories</strong> ·
  <strong>one consistent style</strong> ·
  transparent 1024px PNGs
</p>

<p align="center">
  <a href="https://github.com/iconko-com/agent/actions/workflows/checks.yml"><img alt="Checks" src="https://github.com/iconko-com/agent/actions/workflows/checks.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2370cd"></a>
</p>

<p align="center">
  <a href="https://iconko.com/?utm_source=github&utm_medium=readme&utm_campaign=agent_repo"><strong>Browse the icons →</strong></a>
</p>

<p align="center">
  <a href="https://iconko.com?utm_source=github&utm_medium=readme">Website</a> ·
  <a href="https://iconko.com/claude?utm_source=github&utm_medium=readme">Setup</a> ·
  <a href="https://iconko.com/license?utm_source=github&utm_medium=readme">License</a> ·
  <a href="mailto:support@iconko.com">Support</a>
</p>

---

## Why

Ask a coding agent for a landing page or a pitch deck and the icons are
usually an afterthought: emoji, mismatched clip art, or images copied
from somewhere they aren't licensed. ICONKO gives your agent a large
library of 3D icons in one matching style, and full-quality files you're
allowed to use, so the result looks designed and is safe to ship.

## What's included

| Piece | What it does | Cost |
|-------|--------------|------|
| [**`3d-icons` skill**](skills/3d-icons/SKILL.md) | Helps your agent use icons well: where they help, one style, the right sizes, alt text, fast loading and licensed sources | Free, no account |
| [**`iconko` skill**](skills/iconko/SKILL.md) | How your agent searches ICONKO, shows options and puts licensed icons into the work | Free (the skill itself) |
| **ICONKO MCP server** | Your agent searches 13,000+ 3D icons and puts full-quality 1024px transparent PNGs, licensed for commercial use, into its work | [ICONKO plan](https://iconko.com/dashboard/billing?utm_source=github&utm_medium=readme) |

## Quick start

### Claude (web, desktop, mobile)

Add ICONKO from Claude's directory and click **Connect**: sign in to
ICONKO, choose a plan if you don't have one yet, and click **Allow**.

### Claude Code

Install the plugin (skills and server together):

```bash
claude plugin marketplace add iconko-com/agent
claude plugin install iconko@iconko
```

Or add only the server:

```bash
claude mcp add --scope user --transport http iconko https://iconko.com/mcp
```

Then type `/mcp`, pick `iconko` and choose **Authenticate**: an ICONKO
page opens where you sign in, choose a plan (if you don't have one yet)
and click **Allow**.

### Other apps

The server is hosted at `https://iconko.com/mcp` (Streamable HTTP). Apps
ask you to sign in with your ICONKO account when you connect: no token
to copy. Using the server needs an ICONKO plan.

| App | How |
|-----|-----|
| **Codex** | `codex plugin marketplace add iconko-com/agent`, or `codex mcp add iconko --url https://iconko.com/mcp` then `codex mcp login iconko` |
| **Cursor** | Settings → MCP → Add server → `https://iconko.com/mcp`, or install the plugin from this repository |
| **GitHub Copilot** (VS Code) | Command Palette → **MCP: Add Server** → HTTP → `https://iconko.com/mcp` |
| **GitHub Copilot CLI** | `copilot plugin install iconko-com/agent` |
| **Gemini CLI** | `gemini extensions install https://github.com/iconko-com/agent`, then `/mcp auth iconko` |
| **Any other MCP client** | Add `https://iconko.com/mcp` and sign in when asked |

### Only the skills

The skills work in any agent that supports Agent Skills. Copy
[`skills/3d-icons`](skills/3d-icons) (and [`skills/iconko`](skills/iconko)
if you use the server) into your agent's skills folder, for example
`.claude/skills/` in a project.

## Tools

| Tool | What it does | Needs |
|------|--------------|-------|
| `search_icons` | Find icons by keyword, optionally within a category | Nothing |
| `get_icon` | Details for one icon: name, category, tags, a larger preview, related icons | Nothing |
| `list_categories` | Every category and how many icons it has | Nothing |
| `get_hd_icons` | Full-quality 1024px PNG URLs for up to 20 icons, licensed for commercial use | ICONKO account with a Monthly plan or a lifetime license |

Previews are for choosing only. Icons from `get_hd_icons` can be used in
your own end products (websites, apps, presentations, documents, ads,
client work), but not in logos, resold or redistributed on their own, or
used to train AI models. Full terms: [iconko.com/license](https://iconko.com/license).

## Try it

```text
Build a landing page for a pet-sitting business. Use ICONKO 3D icons for
each of the four services and one larger icon in the hero. Keep them the
same size in the services grid, add alt text, and check the page at
phone and desktop widths.
```

```text
Make a 6-slide pitch deck for a coffee subscription with one ICONKO icon
per slide.
```

## More plugins

Focused plugins live in this repository too, each with its own skill
and the same ICONKO connection:

| Plugin | For | Install in Claude Code |
| --- | --- | --- |
| [Presentation Icons](plugins/presentation-icons) | Slide decks: PowerPoint, Google Slides, Keynote, HTML decks | `claude plugin install presentation-icons@iconko` |
| [Website & App Icons](plugins/website-icons) | Landing pages, websites and app screens | `claude plugin install website-icons@iconko` |
| [Social Media Icons](plugins/social-media-icons) | Instagram and LinkedIn posts and carousels, stories, X posts, YouTube thumbnails | `claude plugin install social-media-icons@iconko` |
| [App Store Screenshots](plugins/app-store-screenshots) | App Store and Google Play screenshots | `claude plugin install app-store-screenshots@iconko` |
| [Icon Set Builder](plugins/icon-set-builder) | A consistent icon set for a product or brand | `claude plugin install icon-set-builder@iconko` |
| [Email & Newsletter Icons](plugins/email-icons) | Marketing emails and newsletters | `claude plugin install email-icons@iconko` |
| [Store & Product Page Icons](plugins/product-page-icons) | Online store and product pages | `claude plugin install product-page-icons@iconko` |
| [Report & Infographic Icons](plugins/report-icons) | Reports, one-pagers and infographics | `claude plugin install report-icons@iconko` |
| [Docs & README Icons](plugins/docs-icons) | READMEs, documentation sites and changelogs | `claude plugin install docs-icons@iconko` |
| [Flyer, Poster & Menu Icons](plugins/print-icons) | Flyers, posters and menus | `claude plugin install print-icons@iconko` |
| [Lesson & Training Icons](plugins/lesson-icons) | Lessons, courses and training materials | `claude plugin install lesson-icons@iconko` |
| [Holiday Campaign Icons](plugins/holiday-icons) | Holiday and seasonal campaigns | `claude plugin install holiday-icons@iconko` |

Add this repository's marketplace first (`claude plugin marketplace add iconko-com/agent`).

## Privacy and security

The plugins connect to the hosted server at `https://iconko.com/mcp`.
Searching sends your search words to ICONKO. Signing in shares your name
and email with ICONKO so it can check your plan. See the
[privacy policy](https://iconko.com/privacy) and [SECURITY.md](SECURITY.md).

## License

The skills and packaging in this repository are [MIT](LICENSE). The
icons themselves are licensed under the [ICONKO license](https://iconko.com/license).
