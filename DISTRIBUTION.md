# Where Iconko is distributed

Every place people can find or install Iconko, and where each one stands.
This file is the checklist: when a listing goes live, changes or needs
updating, it changes here in the same commit.

## What gets distributed

| Piece | Source of truth | Mirrors |
|-------|-----------------|---------|
| MCP server | `https://iconko.com/mcp` (searching is open; full-quality files need sign-in with Iconko) | [`server.json`](server.json) |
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
| [iconko.com/.well-known/agent-skills](https://iconko.com/.well-known/agent-skills/index.json) | The two skills, for agents that discover skills by domain | Live once the site deploy with them is out |
| [GitHub: iconko-com/agent](https://github.com/iconko-com/agent) | Skills, plugins, `server.json` | To do: push (organization created Dec 3) |

### AI apps

| Where | What | Status |
|-------|------|--------|
| Claude (connector directory) | The Iconko connector: Claude app, Claude Code, Claude Desktop | To do |
| Claude (plugin directory) | The Iconko plugin (both skills plus the connector), submitted at claude.ai/directory/manage. `claude plugin validate .` passes | To do |
| Claude Code plugin marketplace | [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json): `claude plugin marketplace add iconko-com/agent` | Live once the repository is public |
| Codex | `codex plugin marketplace add iconko-com/agent` | Live once the repository is public; OpenAI directory: to do |
| Cursor | [`.cursor-plugin`](.cursor-plugin); cursor.directory submission | To do |
| GitHub Copilot CLI | [`.github/plugin`](.github/plugin): `copilot plugin install iconko-com/agent` | Live once the repository is public |
| Gemini CLI | `gemini extensions install https://github.com/iconko-com/agent` | Live once the repository is public |

### MCP registries

| Where | How it gets there | Status |
|-------|-------------------|--------|
| Official MCP Registry | `server.json`, published by the *Publish to MCP Registry* workflow as `io.github.iconko-com/iconko` (needs the repository in a GitHub organization named `iconko-com`) | To do |
| GitHub MCP Registry | Curated by GitHub from the official registry | Automatic after the official registry; request if not picked up |
| Glama, PulseMCP, mcpserver.dev | Read the official registry | Automatic: check a week after publishing |
| Smithery | Publish by URL | To do |
| MCP Market, MCPServers.org, mcp.directory | Submit forms | To do |

### Skill directories

| Where | How it gets there | Status |
|-------|-------------------|--------|
| Skills Directory | Submit form (repository link) | To do |
| skills.sh | Indexed from GitHub | To do |
