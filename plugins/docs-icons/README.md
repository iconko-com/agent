# Docs & README Icons

3D icons for READMEs, documentation sites and changelogs, for Claude and other AI agents. This plugin teaches the agent how to use icons well in READMEs and documentation, and connects it to [ICONKO](https://iconko.com), a library of 13,000+ 3D icons in one consistent style, so it can put full-quality, commercially licensed icons straight into what it makes for you.

## What's inside

| Piece | What it does | Cost |
| --- | --- | --- |
| `docs-icons` skill | How to use icons well in READMEs and documentation: where they help, sizes, one consistent style, export, accessibility and licensing. Works with any icon source. | Free |
| `/pick-icons` command | Plans the icons for a README or documentation page: one per idea, shown for your approval, then placed at the right sizes. | Free |
| `/check-icons` command | Reviews the icons in a README or documentation page and suggests fixes. | Free |
| ICONKO MCP server (`https://iconko.com/mcp`) | Tools to search the library (`search_icons`, `get_icon`, `list_categories`) and to get full-quality 1024px transparent PNGs (`get_hd_icons`). | Needs an ICONKO Monthly plan or a lifetime license. |

The MCP server's tools only read data. They don't change anything in your projects or accounts.

## Your ICONKO account

The ICONKO tools work with your ICONKO account. The first time Claude uses one, you sign in to ICONKO (or create an account) and click **Allow**.

## Try it

- Add a feature grid with a 3D icon per feature to the top of my README.
- Give each top-level section of our Docusaurus site a matching 3D icon.
- Review my README's images for sizing, dark mode and alt text.

## Privacy and security

The plugin contains instructions (Markdown) and a reference to the hosted MCP server at `https://iconko.com/mcp`; it runs no scripts or hooks on your computer. Searching sends your search words to ICONKO. Signing in shares your name and email with ICONKO so it can check your plan, and the full-quality icons it gets for you are recorded to deliver them and prevent abuse. See the [privacy policy](https://iconko.com/privacy). Report security issues to support@iconko.com.

## Related

- [ICONKO](https://github.com/iconko-com/agent): the general ICONKO plugin, with the `3d-icons` and `iconko` skills, and the other ICONKO plugins. All ICONKO plugins share one ICONKO connection.

## License

The skill, commands and packaging are [MIT](LICENSE). The icons themselves are licensed under the [ICONKO license](https://iconko.com/license). Support: support@iconko.com or [GitHub issues](https://github.com/iconko-com/agent/issues).
