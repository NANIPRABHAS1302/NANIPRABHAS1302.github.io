#!/usr/bin/env node
/**
 * Internal Link & Asset Path Validator
 * Scans all HTML files across the portfolio to confirm internal href/src references resolve cleanly.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OPTIONAL_ASSETS = new Set(["assets/profile.jpg", "assets/resume.pdf", "assets/mascot.png"]);
const SKIP_DIRS = new Set([".git", "node_modules", "github-profile-ready", "docs"]);

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, acc);
    else if (entry.name.endsWith(".html") && entry.name !== "_template.html") acc.push(full);
  }
  return acc;
}

const htmlFiles = walkHtml(ROOT);
const errors = [];
let linksChecked = 0;

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, "utf8");
  const relFile = path.relative(ROOT, file).replace(/\\/g, "/");
  const dir = path.dirname(file);

  const matches = [...content.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const raw of matches) {
    if (
      !raw ||
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("data:") ||
      raw.startsWith("#") ||
      raw.includes("{{")
    ) {
      continue;
    }

    const clean = raw.split("#")[0].split("?")[0];
    if (!clean) continue;

    linksChecked++;
    const resolved = clean.startsWith("/") ? path.join(ROOT, clean.slice(1)) : path.resolve(dir, clean);
    const relResolved = path.relative(ROOT, resolved).replace(/\\/g, "/");

    if (OPTIONAL_ASSETS.has(relResolved)) continue;

    const existsDirect = fs.existsSync(resolved);
    const existsIndex = fs.existsSync(path.join(resolved, "index.html"));
    if (!existsDirect && !existsIndex) {
      errors.push(`${relFile}: broken internal link "${raw}" -> "${relResolved}"`);
    }
  }
}

if (errors.length) {
  console.error("Internal link validation FAILED:");
  errors.forEach((e) => console.error("  -", e));
  process.exit(1);
}

console.log(JSON.stringify({ checkLinksOk: true, htmlFilesScanned: htmlFiles.length, linksChecked }));
