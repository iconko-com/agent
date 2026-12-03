# Contributing

Thanks for helping. This repository holds the ICONKO skills and the
plugin packaging for Claude, Codex, Cursor, GitHub Copilot, Gemini CLI
and Antigravity. The MCP server itself runs on iconko.com.

- **Found a problem with a skill or a plugin?** Open an issue with what
  you asked your agent, what it did, and what you expected.
- **Problem with your account, a download or a payment?** Email
  support@iconko.com instead; please don't post account details in
  issues.
- **Security problems:** see [SECURITY.md](SECURITY.md).

Pull requests are welcome for the skills (`skills/*/SKILL.md`) and the
docs. Before opening one, run:

```bash
node scripts/check.mjs
```

It checks that every manifest shares one version, that every MCP config
points at `https://iconko.com/mcp` with no stored credentials, and that
each skill is valid.
