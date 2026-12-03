#!/usr/bin/env node
/*
 * Builds the packages for OpenAI's plugin directory (ChatGPT and Codex):
 *   node scripts/build-openai.mjs        → dist/openai/<name>-<version>.zip
 *
 * Each package uses OpenAI's portable "Agent Plugins" layout: plugin.json at the
 * root (OpenAI settings under extensions["com.openai"]), skills/, assets/ and,
 * for the plugin with the ICONKO server, mcp.json. The skills are the same files
 * as in the Claude plugins; the listing settings come from openai/<name>.json.
 *
 * Each plugin connects to the ICONKO MCP server at its own address (mcpUrl in
 * openai/<name>.json): OpenAI needs each plugin to verify its own server address.
 * They're the same server; see extraMcpHosts in the site's src/config/site.ts.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "dist", "openai");
const SCOPES = ["openid", "profile", "email", "offline_access", "icons"];
const read = p => JSON.parse(readFileSync(join(root, p), "utf8"));

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const file of readdirSync(join(root, "openai")).filter(f => f.endsWith(".json"))) {
  const cfg = read(`openai/${file}`);
  const claude = read(join(cfg.source, ".claude-plugin/plugin.json"));
  const name = claude.name;
  const dir = join(out, name);
  mkdirSync(join(dir, "skills"), { recursive: true });
  mkdirSync(join(dir, "assets"), { recursive: true });

  for (const skill of cfg.skills) cpSync(join(root, cfg.source, "skills", skill), join(dir, "skills", skill), { recursive: true });
  // A README written for OpenAI's directory: the listing text, privacy, support and
  // license, without Claude-specific install steps, plan names, prices or purchase
  // links (OpenAI doesn't allow plugins to promote plans or upgrades).
  const readme = [
    `# ${cfg.interface.displayName}`,
    "",
    cfg.interface.longDescription,
    "",
    "## Try it",
    "",
    ...cfg.interface.defaultPrompt.map(p => `- ${p}`),
    "",
    "## Privacy",
    "",
    cfg.mcp
      ? `The plugin connects to the ICONKO server at ${cfg.mcpUrl}. Searching sends your search words to ICONKO. Signing in shares your name and email with ICONKO so it can check what your account includes, and the full-quality icons you download are recorded to deliver them and prevent abuse. Its tools only read data. See https://iconko.com/privacy.`
      : "This plugin contains instructions (Markdown) only. It runs no code, connects to no server and collects no data. If you also use the ICONKO plugin, see https://iconko.com/privacy.",
    "",
    "## Support",
    "",
    "Email support@iconko.com or use https://iconko.com/contact.",
    "",
    "## License",
    "",
    "The skills in this package are MIT licensed (see LICENSE). ICONKO icons are licensed under the ICONKO license: https://iconko.com/license.",
    ""
  ].join("\n");
  writeFileSync(join(dir, "README.md"), readme);
  cpSync(join(root, cfg.source, "LICENSE"), join(dir, "LICENSE"));
  cpSync(join(root, cfg.source, ".claude-plugin/icon.png"), join(dir, "assets/logo.png"));

  const openai = {
    interface: {
      ...cfg.interface,
      developerName: "ICONKO",
      category: cfg.category,
      capabilities: cfg.capabilities,
      websiteURL: "https://iconko.com",
      supportURL: "https://iconko.com/contact",
      privacyPolicyURL: "https://iconko.com/privacy",
      termsOfServiceURL: "https://iconko.com/terms",
      brandColor: "#FB923C",
      logo: "./assets/logo.png",
      composerIcon: "./assets/logo.png"
    },
    ...(cfg.review ? { review: cfg.review } : {}),
    publication: { release_notes: cfg.release_notes }
  };
  const manifest = {
    $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
    name,
    version: claude.version,
    description: claude.description,
    author: claude.author,
    homepage: claude.homepage,
    repository: claude.repository,
    license: claude.license,
    keywords: cfg.keywords,
    extensions: { "com.openai": openai }
  };
  writeFileSync(join(dir, "plugin.json"), JSON.stringify(manifest, null, 2) + "\n");

  if (cfg.mcp) {
    const mcp = {
      $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
      mcpServers: {
        iconko: {
          type: "streamable-http",
          url: cfg.mcpUrl,
          extensions: { "com.openai": { auth: { type: "oauth", client: { mode: "dcr" }, baseScopes: SCOPES } } }
        }
      }
    };
    writeFileSync(join(dir, "mcp.json"), JSON.stringify(mcp, null, 2) + "\n");
  }

  const zip = join(out, `${name}-${claude.version}.zip`);
  execFileSync("zip", ["-qrX", zip, "."], { cwd: dir });
  console.log(`built ${zip.replace(root, "")}`);
}
