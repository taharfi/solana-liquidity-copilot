# LP Health

## Purpose

Assess an existing LP position using range status, fees earned, impermanent loss estimate, capital efficiency, and action recommendation.

## When to use

Use when the user provides an LP position, wallet-derived balances, current price, current bins, fees earned, or asks whether an existing position is healthy.

## Required inputs

- LP position details
- Current price
- Range or bins
- Fees earned
- Initial capital
- Current token balances

## Optional inputs

- Historic prices
- Entry price
- Rebalance history
- Transaction costs
- Pool volume and fee data
- User risk tolerance

## Workflow

1. Determine whether price is in range, near edge, or out of range.
2. Estimate current value and compare to hold-only reference when possible.
3. Estimate fee profitability and IL.
4. Score position health.
5. Recommend hold, rebalance, widen, migrate, reduce, or exit.

## LP Health Score

Heuristic components:

```text
range_score = 40 if in range, 20 if near edge, 5 if out of range
fee_score = 0-25 based on fees versus estimated IL and costs
efficiency_score = 0-20 based on active liquidity near current price
risk_score = 0-15 based on volatility, depth, and token quality
lp_health_score = range_score + fee_score + efficiency_score + risk_score
```

Interpretation:

- 80-100: Healthy, monitor normally.
- 60-79: Acceptable, watch triggers.
- 40-59: Needs review or partial adjustment.
- 0-39: High risk or likely inefficient.

## Output format

- Position status
- In range, near edge, or out of range
- IL estimate
- Fee profitability estimate
- Capital Efficiency Score
- LP Health Score
- Action recommendation

## Safety checks

- Flag missing entry price or current balances before estimating IL.
- Clarify that fee profitability can be overstated if unclaimed fees are volatile tokens.
- Warn about out-of-range positions holding mostly one asset.
- Recommend confirming balances on-chain before action.

## Examples

Existing LP out of range:

- Current price above upper range.
- Position likely holds mostly quote or base depending pair orientation.
- Fees may stop accumulating or drop materially.
- Recommendation: evaluate rebalance if expected price remains outside range and fees justify costs.

SOL/USDC Meteora position:

- If SOL moved from 160 to 181 and range is 145-172, mark out of range above.
- Check whether fees earned exceed estimated IL and transaction costs.
- Consider widening range if user wants lower maintenance.

## Common mistakes

- Looking only at fees earned.
- Ignoring value versus simply holding tokens.
- Rebalancing every small move without cost analysis.
- Treating out-of-range as automatically bad when directional exposure was intended.

## Escalation and routing notes

- Load `rebalance-advisor.md` when action is requested.
- Load `risk-model.md` when downside or manipulation risk is material.
- Load `meteora-dlmm.md` for new bin or range suggestions.
