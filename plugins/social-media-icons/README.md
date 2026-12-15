# Social Media Icons

3D icons for social media graphics, for Claude and other AI agents. This
plugin teaches the agent how to use icons well in posts, carousels,
stories and thumbnails, and connects it to [ICONKO](https://iconko.com),
a library of 13,000+ 3D icons in one consistent style, so it can put
full-quality, commercially licensed icons straight into what it makes
for you.

## What's inside

| Piece | What it does | Cost |
| --- | --- | --- |
| `social-media-icons` skill | Canvas sizes for Instagram, LinkedIn, X, Facebook, Pinterest, TikTok and YouTube thumbnails, one icon per idea, sizes that read on a phone, contrast and backgrounds, one style per carousel or campaign, sharp exports (a PNG per slide, or one PDF for LinkedIn carousels), alt text, and licensing. Works with any icon source. | Free |
| ICONKO MCP server (`https://iconko.com/mcp`) | Tools to search the library (`search_icons`, `get_icon`, `list_categories`) and to get full-quality 1024px transparent PNGs (`get_hd_icons`). | Needs an ICONKO Monthly plan or a lifetime license. |

The MCP server's tools only read data. They don't change anything in
your projects or accounts.

## Your ICONKO account

The ICONKO tools work with your ICONKO account. The first time Claude
uses one, you sign in to ICONKO (or create an account) and click
**Allow**.

## Try it

- Make a 6-slide LinkedIn carousel about remote-work tips with one 3D icon per slide.
- Design an Instagram post announcing our new coffee subscription, with a big 3D coffee icon.
- Make a YouTube thumbnail for a video called "Budgeting for beginners" with a 3D piggy bank icon.

## Privacy and security

The plugin contains instructions (Markdown) and a reference to the
hosted MCP server at `https://iconko.com/mcp`; it runs no scripts or
hooks on your computer. Searching sends your search words to ICONKO.
Signing in shares your name and email with ICONKO so it can check your
plan, and the full-quality icons it gets for you are recorded to deliver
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
