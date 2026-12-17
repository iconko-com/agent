/*
 * Checks that keep this repository's packaging consistent:
 *   node scripts/check.mjs            the files themselves (runs on every change)
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = path => readFileSync(join(root, path), "utf8");
const json = path => JSON.parse(read(path));
const MCP_URL = "https://iconko.com/mcp";
let failures = 0;
const check = (name, fn) => {
  try {
    fn();
    console.log(`ok    ${name}`);
  } catch (error) {
    failures++;
    console.log(`FAIL  ${name}\n      ${error.message.split("\n").join("\n      ")}`);
    // In GitHub Actions, also as an annotation (readable without the log).
    if (process.env.GITHUB_ACTIONS) console.log(`::error title=${name}::${error.message.replace(/\n/g, " ")}`);
  }
};

// Every file in the repository except .git.
const files = (dir = root) =>
  readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (name === ".git" || name === "node_modules") return [];
    return statSync(path).isDirectory() ? files(path) : [relative(root, path)];
  });
const all = files();

check("every JSON file parses", () => {
  for (const file of all.filter(f => f.endsWith(".json"))) {
    try {
      JSON.parse(read(file));
    } catch (error) {
      throw new Error(`${file}: ${error.message}`);
    }
  }
});

const MANIFESTS = [
  ".claude-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".github/plugin/plugin.json",
  "gemini-extension.json",
  "server.json"
];
check("all plugin manifests and server.json share one version", () => {
  const versions = Object.fromEntries(MANIFESTS.map(file => [file, json(file).version]));
  for (const file of [".claude-plugin/marketplace.json", ".github/plugin/marketplace.json"]) {
    const market = json(file);
    versions[`${file} (metadata)`] = market.metadata.version;
    for (const plugin of market.plugins.filter(p => p.name === "iconko")) versions[`${file} (${plugin.name})`] = plugin.version;
  }
  const distinct = new Set(Object.values(versions));
  assert.equal(distinct.size, 1, `versions differ: ${JSON.stringify(versions, null, 2)}`);
  assert.match([...distinct][0], /^\d+\.\d+\.\d+$/);
});

// Extra plugins in plugins/<name>/ (listed in .claude-plugin/marketplace.json),
// each submitted to the directory on its own.
check("extra plugins in plugins/ are complete and listed", () => {
  const market = json(".claude-plugin/marketplace.json");
  const dirs = existsSync(join(root, "plugins")) ? readdirSync(join(root, "plugins")) : [];
  for (const dir of dirs) {
    const base = `plugins/${dir}`;
    const manifest = json(`${base}/.claude-plugin/plugin.json`);
    // A name the directory refuses as too close to another plugin's gets "-iconko" added.
    assert.ok([dir, `${dir}-iconko`].includes(manifest.name), `${base}: plugin name should be its folder name (or that plus -iconko)`);
    const entry = market.plugins.find(p => p.name === manifest.name);
    assert.ok(entry, `${base}: not listed in .claude-plugin/marketplace.json`);
    assert.equal(entry.source, `./${base}`, `${base}: marketplace source`);
    assert.equal(entry.version, manifest.version, `${base}: marketplace version differs from plugin.json`);
    const server = json(`${base}/.mcp.json`).mcpServers.iconko;
    assert.equal(server?.url, MCP_URL, `${base}/.mcp.json: should point at ${MCP_URL}`);
    assert.equal(server?.headers, undefined, `${base}/.mcp.json: no stored credentials`);
    assert.ok(existsSync(join(root, base, "LICENSE")), `${base}: LICENSE missing`);
    // The directory refuses images it can't check. The one exception is the
    // listing icon, declared as "icon" in plugin.json (512-2048 px, square PNG).
    const images = files(join(root, base)).filter(f => /\.(png|jpe?g|gif|webp|ico|svg|ttf|otf|woff2?)$/i.test(f));
    // ICONKO keeps it (accepted and live); the directory refused it in the other two.
    const expected = manifest.icon ? [`${base}/.claude-plugin/icon.png`] : [];
    assert.deepEqual(images, expected, `${base}: the only image may be the listing icon named in plugin.json`);
    if (manifest.icon) assert.equal(manifest.icon, ".claude-plugin/icon.png", `${base}: plugin.json icon`);
    const words = read(`${base}/README.md`).replace(/```[\s\S]*?```/g, "").split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 40, `${base}/README.md: ${words} words, the directory needs 40+`);
    for (const skill of readdirSync(join(root, base, "skills"))) {
      const md = read(`${base}/skills/${skill}/SKILL.md`);
      assert.match(md, new RegExp(`^---\\nname: ${skill}\\n`), `${base}/skills/${skill}: front matter name`);
      assert.ok(existsSync(join(root, base, "skills", skill, "LICENSE")), `${base}/skills/${skill}: LICENSE missing`);
    }
  }
  for (const plugin of market.plugins)
    assert.ok(dirs.includes(plugin.name.replace(/-iconko$/, "")) || dirs.includes(plugin.name), `marketplace lists ${plugin.name} but plugins/${plugin.name} doesn't exist`);
});

// The ICONKO plugin for Claude lives in plugins/iconko (the directory takes one
// plugin folder with only plugin files). Codex, Cursor, Gemini and OpenAI still
// read the root copies. The directory's scan refuses web addresses, download or
// install steps and file names in a plugin's skills and manifest, so the copies in
// plugins/ are worded for it: same skills and versions, different wording.
check("plugins/iconko matches the root plugin", () => {
  for (const file of [".mcp.json", "LICENSE"])
    assert.ok(readFileSync(join(root, file)).equals(readFileSync(join(root, "plugins/iconko", file))), `plugins/iconko/${file} differs from ${file}`);
  const a = json(".claude-plugin/plugin.json"), b = json("plugins/iconko/.claude-plugin/plugin.json");
  for (const key of ["name", "displayName", "version", "description", "license", "homepage"]) assert.equal(b[key], a[key], `plugins/iconko plugin.json ${key}`);
  assert.deepEqual(readdirSync(join(root, "plugins/iconko/skills")).sort(), readdirSync(join(root, "skills")).sort(), "plugins/iconko/skills: different skills than skills/");
  for (const skill of readdirSync(join(root, "skills"))) {
    const head = text => text.split("\n---\n")[0];
    assert.equal(head(read(`plugins/iconko/skills/${skill}/SKILL.md`)), head(read(`skills/${skill}/SKILL.md`)), `plugins/iconko/skills/${skill}: front matter differs`);
  }
});

check("Claude plugin folders have no text the directory refuses", () => {
  const banned = /https?:|www\.|[a-z0-9-]+\.(com|io|dev|app|org|net)\b|@[a-z]|\bdownload|\binstall|\burls?\b|\blinks?\b|hotlink|\/mcp\b|\.json\b|\]\(|\bnpm\b|\bnpx\b|\bcurl\b|\$\{?[A-Z_]/i;
  for (const dir of readdirSync(join(root, "plugins"))) {
    for (const file of files(join(root, "plugins", dir))) {
      if (/\.png$/.test(file)) continue;
      if (/README\.md$|LICENSE$|\.mcp\.json$/.test(file) && !file.includes("/skills/")) continue;
      if (file.endsWith("/skills/" + file.split("/skills/")[1]) && file.endsWith("LICENSE")) continue;
      let text = read(file);
      if (file.endsWith("plugin.json")) {
        const m = JSON.parse(text);
        delete m.homepage; delete m.repository; delete m.privacyPolicyUrl; delete m.termsOfServiceUrl; delete m.supportUrl; delete m.documentationUrl;
        if (m.author) delete m.author.url;
        text = JSON.stringify(m);
      }
      const hit = text.match(banned);
      assert.ok(!hit, `${file}: "${hit?.[0]}" (the directory refuses web addresses, downloads, installs and file names here)`);
    }
  }
});

// Listing settings for OpenAI's plugin directory (openai/*.json, built by
// scripts/build-openai.mjs). OpenAI limits lengths and doesn't allow plugins to
// advertise prices, plans or upgrades.
check("OpenAI listing settings fit OpenAI's rules", () => {
  const mcpUrls = new Set();
  const PROMO = /\$\d|\bprice[sd]?\b|monthly plan|lifetime licen|\bupgrade|discount|free trial|\bsubscribe/i;
  for (const file of readdirSync(join(root, "openai")).filter(f => f.endsWith(".json"))) {
    const cfg = json(`openai/${file}`);
    const i = cfg.interface;
    assert.ok(existsSync(join(root, cfg.source, ".claude-plugin/plugin.json")), `${file}: source ${cfg.source} has no plugin`);
    for (const skill of cfg.skills) assert.ok(existsSync(join(root, cfg.source, "skills", skill, "SKILL.md")), `${file}: skill ${skill} missing`);
    assert.ok(i.displayName.length <= 30, `${file}: displayName over 30 characters`);
    assert.ok(i.shortDescription.length <= 30, `${file}: shortDescription over 30 characters`);
    assert.ok(i.longDescription.length <= 4000, `${file}: longDescription over 4000 characters`);
    assert.ok(i.defaultPrompt.length <= 3 && i.defaultPrompt.every(p => p.length <= 128), `${file}: at most 3 prompts of 128 characters`);
    assert.ok(cfg.keywords.length <= 25, `${file}: at most 25 keywords`);
    for (const text of [i.displayName, i.shortDescription, i.longDescription, cfg.release_notes])
      assert.doesNotMatch(text, PROMO, `${file}: listing text mentions prices, plans or upgrades`);
    if (cfg.mcp) {
      assert.match(cfg.mcpUrl ?? "", /^https:\/\/iconko\.com\/mcp(\/[a-z-]+)?$/, `${file}: mcpUrl must be an ICONKO MCP address`);
      assert.ok(!mcpUrls.has(cfg.mcpUrl), `${file}: ${cfg.mcpUrl} is already used by another plugin (OpenAI needs one address per plugin)`);
      mcpUrls.add(cfg.mcpUrl);
      const cases = cfg.review?.test_cases ?? {};
      assert.equal(cases.positive?.length, 5, `${file}: OpenAI needs exactly 5 positive test cases`);
      assert.equal(cases.negative?.length, 3, `${file}: OpenAI needs exactly 3 negative test cases`);
      for (const c of cases.positive) assert.ok(c.tools_triggered && c.expected_behavior, `${file}: "${c.description}" needs tools_triggered and expected_behavior`);
    } else {
      assert.equal(cfg.review, undefined, `${file}: skills-only plugins have no review cases`);
    }
  }
});

check("every MCP config points at the ICONKO server, with no credentials", () => {
  const configs = {
    ".mcp.json": json(".mcp.json").mcpServers.iconko,
    "mcp.json": json("mcp.json").mcpServers.iconko,
    "mcp_config.json": json("mcp_config.json").mcpServers.iconko,
    "gemini-extension.json": json("gemini-extension.json").mcpServers.iconko
  };
  for (const [file, config] of Object.entries(configs)) {
    assert.ok(config, `${file}: no "iconko" server`);
    const url = config.url || config.httpUrl || config.serverUrl;
    assert.equal(url, MCP_URL, `${file}: points at ${url}`);
    assert.equal(config.headers, undefined, `${file}: plugins sign in with OAuth, never a stored header`);
    assert.equal(config.command, undefined, `${file}: use the remote server, not a local command`);
  }
  const remote = json("server.json").remotes[0];
  assert.equal(remote.url, MCP_URL);
});

check("no tokens or secrets anywhere", () => {
  const patterns = [
        [/Bearer\s+(?!\$\{|<|YOUR|your)[A-Za-z0-9._-]{16,}/, "a literal Bearer token"],
    [/gh[pousr]_[A-Za-z0-9]{30,}/, "a GitHub token"],
    [/sk-[A-Za-z0-9]{20,}/, "an API key"]
  ];
  for (const file of all.filter(f => !/\.(png|jpg|webp|gif|ico|woff2?)$/.test(f))) {
    const text = read(file);
    for (const [pattern, what] of patterns) {
      assert.ok(!pattern.test(text), `${file} contains ${what}`);
    }
  }
});

check("skills: folder name matches the skill name, and each has a license", () => {
  for (const name of readdirSync(join(root, "skills"))) {
    const skill = read(`skills/${name}/SKILL.md`);
    const front = skill.match(/^---\n([\s\S]*?)\n---/);
    assert.ok(front, `skills/${name}: no frontmatter`);
    assert.match(front[1], new RegExp(`^name: ${name}$`, "m"), `skills/${name}: name doesn't match the folder`);
    assert.match(front[1], /^description: .{40,}/m, `skills/${name}: description missing or too short`);
    assert.ok(existsSync(join(root, `skills/${name}/LICENSE`)), `skills/${name}: no LICENSE`);
  }
});

check("files the manifests point to exist", () => {
  const codex = json(".codex-plugin/plugin.json");
  const paths = [
    codex.skills,
    codex.mcpServers,
    codex.interface.logo,
    codex.interface.composerIcon,
    ...(codex.interface.screenshots || []),
    json(".github/plugin/plugin.json").skills,
    json(".github/plugin/plugin.json").mcpServers,
    json(".cursor-plugin/plugin.json").logo,
    json("gemini-extension.json").contextFileName
  ].filter(Boolean);
  for (const path of paths) assert.ok(existsSync(join(root, path)), `missing: ${path}`);
});

if (failures) {
  console.log(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
