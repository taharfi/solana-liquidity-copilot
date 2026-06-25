import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const requiredFiles = [
  "README.md",
  "LICENSE",
  "install.sh",
  "package.json",
  "skill/SKILL.md",
  "skill/meteora-dlmm.md",
  "skill/jupiter-routing.md",
  "skill/liquidity-simulator.md",
  "skill/token-launch-liquidity.md",
  "skill/lp-health.md",
  "skill/rebalance-advisor.md",
  "skill/risk-model.md",
  "skill/troubleshooting.md",
  "commands/simulate-liquidity.md",
  "commands/design-meteora-pool.md",
  "commands/analyze-jupiter-route.md",
  "commands/plan-token-launch.md",
  "commands/check-lp-health.md",
  "commands/rebalance-position.md",
  "agents/liquidity-strategist.md",
  "agents/meteora-expert.md",
  "agents/jupiter-integrator.md",
  "agents/risk-analyst.md",
  "rules/solana-defi-safety.md",
  "rules/meteora-dlmm-assumptions.md",
  "rules/jupiter-api-assumptions.md",
  "rules/financial-disclaimer.md"
];

for (const file of requiredFiles) {
  const fullPath = path.join(root, file);
  assert.ok(fs.existsSync(fullPath), `Missing required file: ${file}`);
  assert.ok(fs.statSync(fullPath).size > 0, `File is empty: ${file}`);
}

const readme = fs.readFileSync(path.join(root, "README.md"), "utf8").toLowerCase();
assert.match(readme, /installation/, "README must include installation section");
assert.match(readme, /usage examples/, "README must include usage section");

console.log("structure.test.js passed");
