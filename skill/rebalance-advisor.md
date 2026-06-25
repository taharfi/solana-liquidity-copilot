# Rebalance Advisor

## Purpose

Decide whether to rebalance, widen, narrow, migrate, hold, reduce, or exit a liquidity position.

## When to use

Use when the user asks whether to rebalance, widen range, narrow range, migrate liquidity, hold, exit, or react to volatility.

## Required inputs

- Current LP position
- Current price
- Volatility
- Fees earned
- Position age
- Gas or transaction cost estimate
- Risk tolerance

## Optional inputs

- Current range or bins
- Expected future volume
- Historic price path
- Alternative pool options
- Treasury constraints

## Workflow

1. Determine range status and inventory skew.
2. Estimate incremental fees from staying versus moving.
3. Estimate rebalance cost and added IL risk.
4. Assign Rebalance Urgency.
5. Provide execution checklist and stop conditions.

## Rebalance urgency model

```text
urgency_points = 0
+3 if out of range
+2 if near range edge
+2 if volatility increased materially
+2 if fee accrual has fallen
+1 if position age exceeds planned review cadence
-2 if transaction costs exceed expected incremental fees
-1 if user has low monitoring capacity
```

Interpretation:

- Low: 0-2
- Medium: 3-5
- High: 6+

Break-even:

```text
rebalance_break_even_days = rebalance_cost / expected_incremental_daily_fees
```

If break-even exceeds the user's horizon, prefer hold, widen later, or reduce exposure.

## Output format

- Rebalance or no-rebalance recommendation
- Suggested new range or bins
- Exit, migrate, or hold advice
- Break-even analysis
- Rebalance Urgency
- Execution checklist

## Safety checks

- Do not recommend churn when costs dominate.
- Warn about rebalancing into volatility spikes.
- Flag token tax, freeze authority, or liquidity migration risk when relevant.
- Recommend small changes if uncertainty is high.

## Examples

Volatility spike:

- Current range was chosen for normal volatility.
- Price now spends time near edge.
- Fees rose but IL risk also rose.
- Recommendation: widen if user wants lower maintenance; narrow only if monitoring and execution discipline are strong.

Out-of-range SOL/USDC:

- If fees slowed and price remains outside range, rebalance urgency is Medium or High depending costs and outlook.
- If the user wants directional exposure, holding can still be valid.

## Common mistakes

- Rebalancing solely because price moved.
- Ignoring break-even time.
- Migrating to a pool with worse route quality.
- Narrowing after volatility has already expanded.

## Escalation and routing notes

- Load `lp-health.md` first if position health has not been assessed.
- Load `liquidity-simulator.md` for scenario comparison.
- Load `meteora-dlmm.md` for specific bin and range design.
