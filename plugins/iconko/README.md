# ICONKO

3D icons for what Claude builds. This plugin teaches the agent how to use
icons well, and connects it to [ICONKO](https://iconko.com), a library of
13,000+ 3D icons in one consistent style, so it can put full-quality,
commercially licensed icons straight into the pages, apps, decks and
documents it makes for you.

## What's inside

| Piece | What it does | Cost |
| --- | --- | --- |
| `3d-icons` skill | Where icons actually help, one consistent style, sizes and spacing, alt text, fast loading, and only using images you're licensed to use. Works with any icon source. | Free |
| `iconko` skill | How to use the ICONKO tools: search, pick, get full-quality files and put them in the work. | Free |
| ICONKO MCP server (`https://iconko.com/mcp`) | Tools to search the library (`search_icons`, `get_icon`, `list_categories`) and to get full-quality 1024px transparent PNGs (`get_hd_icons`). | Needs an ICONKO Monthly plan or a lifetime license. |

The MCP server's tools only read data. They don't change anything in
your projects or accounts.

## Install

In Claude Code:

```bash
claude plugin marketplace add iconko-com/agent
claude plugin install iconko@iconko
```

Then type `/mcp`, pick `iconko` and choose **Authenticate**. Sign in to
ICONKO (or create an account) and click **Allow**.

In Claude (web, desktop and mobile), install it from the plugin
directory once it's listed there.

## Try it

- Find 3D coffee shop icons in ICONKO.
- Make a landing page for a coffee shop with a 3D icon above each feature.
- Make a 5-slide pitch deck for a fitness app with a matching icon on each slide.

## Privacy and security

The plugin contains instructions (Markdown) and a reference to the
hosted MCP server at `https://iconko.com/mcp`; it runs no scripts or
hooks on your computer. Searching sends your search words to ICONKO.
Signing in shares your name and email with ICONKO so it can check your
plan, and the full-quality icons it downloads are recorded to deliver
them and prevent abuse. See the [privacy policy](https://iconko.com/privacy).
Report security issues to support@iconko.com.

## Related

- [Presentation Icons](https://github.com/iconko-com/agent/tree/main/plugins/presentation-icons)
  and [Website & App Icons](https://github.com/iconko-com/agent/tree/main/plugins/website-icons):
  ICONKO plugins focused on slides and on websites. All ICONKO plugins
  share one ICONKO connection.

## License

The skills and packaging in this repository are [MIT](LICENSE). The icons
themselves are licensed under the [ICONKO license](https://iconko.com/license).
Support: support@iconko.com or [GitHub issues](https://github.com/iconko-com/agent/issues).
