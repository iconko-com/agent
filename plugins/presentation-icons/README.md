# Presentation Icons

3D icons for slide decks and presentations, for Claude and other AI agents. This plugin teaches the
agent how to use icons well in this kind of work, and connects it to
[ICONKO](https://iconko.com), a library of 13,000+ 3D icons in one
consistent style, so it can put full-quality, commercially licensed icons
straight into what it builds for you.

## What's inside

| Piece | What it does | Cost |
| --- | --- | --- |
| `presentation-icons` skill | Which slides get an icon, sizes for a 16:9 slide, one style across the deck, keeping icons sharp in PowerPoint, Google Slides, Keynote, PDF and HTML decks, alt text, and licensing. Works with any icon source. | Free |
| ICONKO MCP server (`https://iconko.com/mcp`) | Tools to search the library (`search_icons`, `get_icon`, `list_categories`) and to get full-quality 1024px transparent PNGs (`get_hd_icons`). | Searching is free. Full-quality icons need an ICONKO Monthly plan or a lifetime license. |

The MCP server's tools only read data. They don't change anything in
your projects or accounts.

## Install

In Claude Code:

```bash
claude plugin marketplace add iconko-com/agent
claude plugin install presentation-icons@iconko
```

Then type `/mcp`, pick `iconko` and choose **Authenticate**. Sign in to
ICONKO (or create an account) and click **Allow**.

In Claude (web, desktop and mobile), install it from the plugin
directory once it's listed there.

## Try it

- Make a 6-slide pitch deck for a coffee subscription with one 3D icon per slide.
- Add matching icons to the agenda and section slides of my-deck.pptx.
- Turn these five bullet points into a feature slide with an icon above each one.

## Privacy and security

The plugin contains instructions (Markdown) and a reference to the
hosted MCP server at `https://iconko.com/mcp`; it runs no scripts or
hooks on your computer. Searching sends your search words to ICONKO.
Signing in shares your name and email with ICONKO so it can check your
plan, and the full-quality icons it downloads are recorded to deliver
them and prevent abuse. See the [privacy policy](https://iconko.com/privacy).
Report security issues to support@iconko.com.

## Related

- [ICONKO](https://github.com/iconko-com/agent): the general ICONKO
  plugin, with the `3d-icons` and `iconko` skills. All ICONKO plugins
  live in that repository and share one ICONKO connection.

## License

The skill and packaging in this repository are [MIT](LICENSE). The icons
themselves are licensed under the [ICONKO license](https://iconko.com/license).
Support: support@iconko.com or [GitHub issues](https://github.com/iconko-com/agent/issues).
