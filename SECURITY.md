# Security

## Reporting a problem

If you find a security problem in ICONKO (the website, the MCP server at
`https://iconko.com/mcp`, sign-in, payments, or anything in this
repository), email **support@iconko.com** with "Security" in the subject.

Please include:

- what you found and where (a URL, tool name or file),
- the steps to reproduce it,
- what someone could do with it.

**Don't open a public GitHub issue for it.** You can also use GitHub's
private [Report a vulnerability](https://github.com/iconko-com/agent/security/advisories/new)
form on this repository.

Test only with your own account, don't access other people's accounts or
data, don't change or delete data, and don't run tests that slow the
service down for others. Research done this way, in good faith, is
welcome.

We'll reply within 3 working days, keep you updated while we fix it, and
credit you when it's fixed if you'd like.

## What's in scope

- iconko.com: accounts, email-code and Google sign-in, downloads,
  payments and the account area
- The MCP server at `https://iconko.com/mcp` and its sign-in (OAuth)
- The skills and plugin packaging in this repository

## What this repository contains

Instructions (skills) and configuration only. No code runs on your
machine: every plugin connects to the hosted server at
`https://iconko.com/mcp`, which signs you in with your ICONKO account
when a tool needs it. No tokens or credentials are stored here.
