# Where ICONKO is distributed

Every place people can find or install ICONKO, and where each one stands.
This file is the checklist: when a listing goes live, changes or needs
updating, it changes here in the same commit.

## What gets distributed

| Piece | Source of truth | Mirrors |
|-------|-----------------|---------|
| MCP server | `https://iconko.com/mcp` (sign in with an ICONKO account with a plan when connecting) | [`server.json`](server.json) |
| `3d-icons` and `iconko` skills | [`iconko.com/.well-known/agent-skills/`](https://iconko.com/.well-known/agent-skills/index.json) | [`skills/`](skills) (checked weekly by the *Skill matches iconko.com* workflow) |
| Plugins | This repository | Claude, Codex, Cursor, GitHub Copilot, Gemini CLI and Antigravity packaging |

Production (iconko.com) always wins: if a copy here differs from what
iconko.com serves, the copy here is the one to fix.

## Status

**Live**: anyone can find or install it today. **In review**: submitted,
waiting for the store. **To do**: not submitted yet. **Automatic**: picked
up from another listing, nothing to submit, just confirm it appeared.

### Our own

| Where | What | Status |
|-------|------|--------|
| [iconko.com/claude](https://iconko.com/claude) | Setup steps for Claude and the connector address | Live |
| [iconko.com/.well-known/agent-skills](https://iconko.com/.well-known/agent-skills/index.json) | The two skills, for agents that discover skills by domain | Live Dec 3 |
| [GitHub: iconko-com/agent](https://github.com/iconko-com/agent) | Skills, plugins, `server.json` | Live Dec 3; Checks and Plugin scan pass |

### AI apps

| Where | What | Status |
|-------|------|--------|
| Claude (connector directory) | The ICONKO connector: Claude app, Claude Code, Claude Desktop | To do |
| Claude (plugin directory) | The ICONKO plugin (both skills plus the connector), submitted at claude.ai/directory/manage. `claude plugin validate .` passes | To do |
| Claude Code plugin marketplace | [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json): `claude plugin marketplace add iconko-com/agent` | Live Dec 3 |
| Codex | `codex plugin marketplace add iconko-com/agent` | Live Dec 3 from GitHub; OpenAI directory: to do |
| Cursor | [`.cursor-plugin`](.cursor-plugin); cursor.directory submission | To do |
| GitHub Copilot CLI | [`.github/plugin`](.github/plugin): `copilot plugin install iconko-com/agent` | Live Dec 3 |
| Gemini CLI | `gemini extensions install https://github.com/iconko-com/agent` | Live Dec 3 |

### MCP registries

| Where | How it gets there | Status |
|-------|-------------------|--------|
| Official MCP Registry | `server.json`, published by the *Publish to MCP Registry* workflow as `io.github.iconko-com/iconko` | Live Dec 3 (1.0.0, active) |
| GitHub MCP Registry | Curated by GitHub from the official registry | Automatic after the official registry (published Dec 3); request if not listed by Dec 10 |
| Glama, PulseMCP, mcpserver.dev | Read the official registry | Automatic: check around Dec 10 |
| Smithery | Publish by URL | To do |
| MCP Market, MCPServers.org, mcp.directory | Submit forms | To do |

### Skill directories

| Where | How it gets there | Status |
|-------|-------------------|--------|
| Skills Directory | Submit form (repository link) | To do |
| skills.sh | Indexed from GitHub | To do |

### Claude plugin directory: one branch per plugin

Each plugin in the Claude directory follows its own branch, so a change to
one plugin never creates new versions of the others (the directory makes a
new version for every commit on a tracked branch, even when the plugin's
folder didn't change). `main` is not tracked by the directory.

| Plugin | Tracked branch | Plugin path |
|--------|----------------|-------------|
| ICONKO | `iconko` | `plugins/iconko` |
| Presentation Icons | `presentation-icons` | `plugins/presentation-icons` |
| Website & App Icons | `website-icons` | `plugins/website-icons` |
| Social Media Icons | `social-media-icons` | `plugins/social-media-icons` |
| App Store Screenshots | `app-store-screenshots` | `plugins/app-store-screenshots` |
| Icon Set Builder | `icon-set-builder` | `plugins/icon-set-builder` |
| Email & Newsletter Icons | `email-icons` | `plugins/email-icons` |
| Store & Product Page Icons | `product-page-icons` | `plugins/product-page-icons` |
| Report & Infographic Icons | `report-icons` | `plugins/report-icons` |
| Docs & README Icons | `docs-icons` | `plugins/docs-icons` |
| Flyer, Poster & Menu Icons | `print-icons` | `plugins/print-icons` |
| Lesson & Training Icons | `lesson-icons` | `plugins/lesson-icons` |
| Holiday Campaign Icons | `holiday-icons` | `plugins/holiday-icons` |

To update one plugin: change it on `main`, then move only its branch
(`git push origin main:<branch>` when nothing else changed, or cherry-pick).
A new plugin gets a new branch and is submitted with that branch in
"Branch or tag". Plugin folders keep only plugin files and no undeclared
images; `node scripts/check.mjs` checks the words the directory refuses.

### OpenAI plugin directory (ChatGPT and Codex)

Built with `node scripts/build-openai.mjs` into `dist/openai/*.zip` (not committed)
from the same skills, with listing settings in `openai/*.json`. Upload each ZIP at
platform.openai.com/plugins.

| Plugin | Package | Notes |
|--------|---------|-------|
| ICONKO | `iconko-<version>.zip` | Skills + MCP server at `https://iconko.com/mcp`. |
| Presentation Icons | `presentation-icons-<version>.zip` | Skill + MCP server at `https://iconko.com/mcp/slides`. |
| Website & App Icons | `website-icons-<version>.zip` | Skill + MCP server at `https://iconko.com/mcp/web`. |

The same ICONKO server answers at all three paths, each its own OAuth resource.
Domain verification: put the portal's token in Render as `OPENAI_APPS_CHALLENGE`
(served at /.well-known/openai-apps-challenge). If the second or third plugin gets
a different token from the first, the paths can't all verify on iconko.com; then
give those plugins their own hostnames. Each package has 5 positive and 3
negative review cases; add the demo video link and reviewer login in the portal.

OpenAI doesn't allow plugins to show plans, prices or purchase links, so the
server answers ChatGPT and Codex without them when an account has no full-quality
access; `scripts/check.mjs` keeps prices and upgrade wording out of the listings.
