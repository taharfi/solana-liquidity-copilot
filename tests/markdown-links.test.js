import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const markdownFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    if (entry.isFile() && entry.name.endsWith(".md")) markdownFiles.push(full);
  }
}

walk(root);

const linkPattern = /\[[^\]]+\]\(([^)]+\.md)\)/g;

for (const file of markdownFiles) {
  const body = fs.readFileSync(file, "utf8");
  assert.ok(body.trim().length > 20, `Markdown file too small: ${path.relative(root, file)}`);

  for (const match of body.matchAll(linkPattern)) {
    const target = match[1].split("#")[0];
    if (/^https?:/.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), target);
    assert.ok(
      resolved.startsWith(root),
      `Markdown link escapes root in ${path.relative(root, file)}: ${target}`
    );
    assert.ok(
      fs.existsSync(resolved),
      `Broken markdown link in ${path.relative(root, file)}: ${target}`
    );
  }
}

console.log("markdown-links.test.js passed");
