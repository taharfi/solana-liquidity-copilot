import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skill = fs.readFileSync(path.join(root, "skill", "SKILL.md"), "utf8");

const focusedFiles = [
  "meteora-dlmm.md",
  "jupiter-routing.md",
  "liquidity-simulator.md",
  "token-launch-liquidity.md",
  "lp-health.md",
  "rebalance-advisor.md",
  "risk-model.md",
  "troubleshooting.md"
];

for (const file of focusedFiles) {
  assert.match(skill, new RegExp(file.replace(".", "\\.")), `SKILL.md must route to ${file}`);
  assert.ok(fs.existsSync(path.join(root, "skill", file)), `Missing routed file: ${file}`);
}

const commandFiles = [
  "simulate-liquidity.md",
  "design-meteora-pool.md",
  "analyze-jupiter-route.md",
  "plan-token-launch.md",
  "check-lp-health.md",
  "rebalance-position.md"
];

for (const file of commandFiles) {
  assert.ok(fs.existsSync(path.join(root, "commands", file)), `Missing command file: ${file}`);
}

assert.match(skill, /progressive routing/i, "SKILL.md must describe progressive routing");
assert.match(skill, /financial advice/i, "SKILL.md must include financial safety language");

console.log("skill-routing.test.js passed");
