# Where ICONKO is distributed

Every place people can find or install ICONKO, and where each one stands.
This file is the checklist: when a listing goes live, changes or needs
updating, it changes here in the same commit.

## What gets distributed

| Piece | Source of truth | Mirrors |
|-------|-----------------|---------|
| MCP server | `https://iconko.com/mcp` (searching is open; full-quality files need sign-in with ICONKO) | [`server.json`](server.json) |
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

### OpenAI plugin directory (ChatGPT and Codex)

Built with `node scripts/build-openai.mjs` into `dist/openai/*.zip` (not committed)
from the same skills, with listing settings in `openai/*.json`. Upload each ZIP at
platform.openai.com/plugins.

| Plugin | Package | Notes |
|--------|---------|-------|
| ICONKO | `iconko-<version>.zip` | Skills + MCP server at `https://iconko.com/mcp`. Verification token → Render env `OPENAI_APPS_CHALLENGE`. |
| Presentation Icons | `presentation-icons-<version>.zip` | Skill + MCP server at `https://mcp-slides.iconko.com/mcp`. Token → `OPENAI_APPS_CHALLENGE_SLIDES`. |
| Website & App Icons | `website-icons-<version>.zip` | Skill + MCP server at `https://mcp-web.iconko.com/mcp`. Token → `OPENAI_APPS_CHALLENGE_WEB`. |

OpenAI needs each plugin to verify its own server address, so the same ICONKO
server answers at three addresses (DNS record + Render custom domain for each
extra one). Each package has 5 positive and 3 negative review cases; add the demo
video link and reviewer login in the portal. Tokens are served at
`/.well-known/openai-apps-challenge` on each address.

OpenAI doesn't allow plugins to show plans, prices or purchase links, so the
server answers ChatGPT and Codex without them when an account has no full-quality
access; `scripts/check.mjs` keeps prices and upgrade wording out of the listings.
