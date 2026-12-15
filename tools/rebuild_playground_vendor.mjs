#!/usr/bin/env node
// Optional rebuild tool for site/playground/vendor/.
// Usage: node tools/rebuild_playground_vendor.mjs
// Needs Node 18+ and npm registry access. Pages/CI never run this: the built
// bundles and license texts are committed under site/playground/vendor/.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "site", "playground", "vendor");
const LICENSES = path.join(OUT, "LICENSES");

const PACKAGES = {
  "@codemirror/autocomplete": "6.20.4",
  "@codemirror/commands": "6.11.2",
  "@codemirror/language": "6.13.1",
  "@codemirror/lint": "6.9.8",
  "@codemirror/search": "6.7.3",
  "@codemirror/state": "6.7.6",
  "@codemirror/view": "6.44.3",
  "@lezer/highlight": "1.2.5",
  "esbuild": "0.28.2",
  "fflate": "0.8.4",
  "lz-string": "1.5.0"
};

const RUNTIME = [
  "@codemirror/autocomplete",
  "@codemirror/commands",
  "@codemirror/language",
  "@codemirror/lint",
  "@codemirror/search",
  "@codemirror/state",
  "@codemirror/view",
  "@lezer/common",
  "@lezer/highlight",
  "@lezer/lr",
  "@lezer/rust",
  "@lezer/javascript",
  "@lezer/css",
  "@lezer/html",
  "crelt",
  "style-mod",
  "w3c-keyname",
  "lz-string",
  "fflate"
];

const ENTRIES = {
  "codemirror.bundle.js": `
    import * as view from "@codemirror/view";
    import * as state from "@codemirror/state";
    import * as commands from "@codemirror/commands";
    import * as language from "@codemirror/language";
    import * as search from "@codemirror/search";
    import * as autocomplete from "@codemirror/autocomplete";
    import * as lint from "@codemirror/lint";
    import { tags } from "@lezer/highlight";
    const api = { view, state, commands, language, search, autocomplete, lint, tags };
    globalThis.KRC_CM = api;
    if (typeof module !== "undefined" && module.exports) module.exports = api;
  `,
  "lz-string.js": `
    import * as lz from "lz-string";
    const api = lz.default || lz;
    globalThis.KRC_LZString = api;
    if (typeof module !== "undefined" && module.exports) module.exports = api;
  `,
  "fflate.js": `
    import * as fflate from "fflate";
    globalThis.KRC_FFlate = fflate;
    if (typeof module !== "undefined" && module.exports) module.exports = fflate;
  `
};

function run(cmd, args, cwd) {
  const result = spawnSync(cmd, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32"
  });
  if (result.status !== 0) {
    throw new Error("Command failed: " + cmd + " " + args.join(" "));
  }
}

async function main() {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "krc-vendor-"));
  try {
    fs.writeFileSync(
      path.join(work, "package.json"),
      JSON.stringify({ name: "krc-vendor-build", private: true, type: "module" }, null, 2)
    );
    const install = Object.entries(PACKAGES).map(([name, version]) => name + "@" + version);
    const npm = process.platform === "win32" ? "npm.cmd" : "npm";
    run(npm, ["install", "--no-audit", "--no-fund", "--ignore-scripts", "--save-exact", ...install], work);

    const esbuild = await import("file:///" + path.join(work, "node_modules", "esbuild", "lib", "main.js").replace(/\\/g, "/"));
    for (const [fileName, source] of Object.entries(ENTRIES)) {
      const entry = path.join(work, "entry-" + fileName.replace(/\.js$/, ".mjs"));
      const outFile = path.join(OUT, fileName);
      fs.writeFileSync(entry, source);
      await esbuild.build({
        entryPoints: [entry],
        bundle: true,
        format: "iife",
        target: "es2020",
        minify: true,
        legalComments: "none",
        outfile: outFile
      });
      const bytes = fs.statSync(outFile).size;
      console.log("built", path.relative(ROOT, outFile), bytes, "bytes");
    }

    fs.mkdirSync(LICENSES, { recursive: true });
    fs.writeFileSync(path.join(LICENSES, "README.txt"), [
      "License texts for the locally vendored browser libraries.",
      "Bundles in ../ are unmodified build outputs of the pinned packages listed in",
      "tools/rebuild_playground_vendor.mjs.",
      ""
    ].join("\n"));

    for (const name of RUNTIME) {
      const pkgDir = path.join(work, "node_modules", ...name.split("/"));
      if (!fs.existsSync(pkgDir)) continue;
      const candidates = fs.readdirSync(pkgDir).filter((file) =>
        /^(licen[cs]e|copying)(\.(md|txt))?$/i.test(file));
      if (!candidates.length) {
        console.warn("no license file for", name);
        continue;
      }
      const safe = name.replace(/^@/, "").replace(/\//g, "-");
      const license = fs.readFileSync(path.join(pkgDir, candidates[0]), "utf8").trim();
      fs.writeFileSync(
        path.join(LICENSES, safe + ".txt"),
        name + " " + PACKAGES[name] + "\n\n" + license + "\n"
      );
    }
    console.log("vendored files written to", path.relative(ROOT, OUT));
  } finally {
    try {
      fs.rmSync(work, { recursive: true, force: true });
    } catch (error) {
      console.warn("could not remove temp build directory:", work);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
