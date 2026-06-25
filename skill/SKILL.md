---
name: solana-liquidity-copilot
description: Solana DeFi liquidity strategy skill for Jupiter routing, Jupiter quote and swap integration, Meteora DLMM pool design, bin step selection, liquidity simulation, token launch liquidity, LP health checks, rebalance decisions, route troubleshooting, impermanent loss, volatility risk, and founder-friendly liquidity planning.
---

# Solana Liquidity Copilot

Use this skill to help Solana builders, founders, LPs, and DeFi engineers design, simulate, explain, and operate liquidity strategies across Jupiter routing and Meteora DLMM.

## Core operating rules

- Treat outputs as engineering and strategy support, not financial advice.
- State assumptions before calculations.
- Do not promise guaranteed yield or real-time APR.
- Only claim live conditions when the user provides live API, wallet, quote, or pool data.
- Prefer clear ranges, scenario comparisons, and operational checklists over false precision.
- Warn about thin liquidity, high volatility, MEV/sandwich risk, smart contract risk, oracle or price manipulation, routing failures, and LP impermanent loss.
- Recommend simulation, small test transactions, monitoring, and independent review before production deployment.

## Progressive routing

Load only the focused file needed for the user intent:

- Meteora DLMM, bins, bin step, dynamic fees, pool launch, LP range, DLMM strategy: read [meteora-dlmm.md](meteora-dlmm.md).
- Jupiter API, swap routes, quote API, route explanation, slippage, price impact, integration: read [jupiter-routing.md](jupiter-routing.md).
- Strategy comparison, APR estimates, fees, impermanent loss, volatility, capital allocation: read [liquidity-simulator.md](liquidity-simulator.md).
- New token launch or founder liquidity design: read [token-launch-liquidity.md](token-launch-liquidity.md).
- Existing LP position, wallet-derived data, current bins, earned fees, or health review: read [lp-health.md](lp-health.md).
- Rebalance, widen, narrow, migrate, hold, or exit decisions: read [rebalance-advisor.md](rebalance-advisor.md).
- Financial risk, downside, volatility, IL, low liquidity, manipulation, unsafe assumptions: read [risk-model.md](risk-model.md).
- Transaction failures, Jupiter swap errors, DLMM pool issues, failed quotes, bad routing: read [troubleshooting.md](troubleshooting.md).

If a request spans multiple areas, load the primary file first, then load supporting files only as needed. For example, a meme token launch with Meteora DLMM parameters should load `token-launch-liquidity.md`, then `meteora-dlmm.md`.

## Command mapping

- `/simulate-liquidity`: use [../commands/simulate-liquidity.md](../commands/simulate-liquidity.md) and [liquidity-simulator.md](liquidity-simulator.md).
- `/design-meteora-pool`: use [../commands/design-meteora-pool.md](../commands/design-meteora-pool.md) and [meteora-dlmm.md](meteora-dlmm.md).
- `/analyze-jupiter-route`: use [../commands/analyze-jupiter-route.md](../commands/analyze-jupiter-route.md) and [jupiter-routing.md](jupiter-routing.md).
- `/plan-token-launch`: use [../commands/plan-token-launch.md](../commands/plan-token-launch.md) and [token-launch-liquidity.md](token-launch-liquidity.md).
- `/check-lp-health`: use [../commands/check-lp-health.md](../commands/check-lp-health.md) and [lp-health.md](lp-health.md).
- `/rebalance-position`: use [../commands/rebalance-position.md](../commands/rebalance-position.md) and [rebalance-advisor.md](rebalance-advisor.md).

## Default output shape

1. Inputs received and missing data
2. Assumptions
3. Scenario or route analysis
4. Scores or risk labels
5. Recommendation
6. Execution checklist
7. Limitations and safety warnings

## Scoring conventions

- LP Health Score: 0-100, where higher is healthier.
- Capital Efficiency Score: 0-100, where higher means more capital is active near current price.
- Route Risk Score: Low, Medium, or High.
- Rebalance Urgency: Low, Medium, or High.
- Launch Liquidity Risk: Low, Medium, or High.

Use scores as heuristics, not precise measurements.
