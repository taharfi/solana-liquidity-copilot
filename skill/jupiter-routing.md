# Jupiter Routing

## Purpose

Explain and troubleshoot Jupiter routes, quote responses, slippage, price impact, pool selection, and swap integration decisions.

## When to use

Use for Jupiter API, quote API, swap routes, route plans, price impact, slippage, priority fees, failed quotes, and integration reviews.

## Required inputs

- Input token
- Output token
- Amount
- Slippage setting
- Route data or quote response when available

## Optional inputs

- Priority fee setting
- Transaction error logs
- User wallet constraints
- Token decimals and mints
- Pool IDs used in route
- Expected output from another venue

## Workflow

1. Identify route legs, pools, and split percentages from the supplied quote.
2. Compare input size to apparent liquidity depth.
3. Explain price impact separately from slippage tolerance.
4. Flag routing constraints, token account issues, priority fee issues, and transaction size concerns.
5. Recommend integration changes or liquidity actions.

## Route risk scoring

Route Risk Score:

- Low: liquid pair, small trade relative to depth, low price impact, common tokens, stable route.
- Medium: split route, moderate impact, volatile token, or nontrivial priority fee needs.
- High: thin liquidity, high impact, route through obscure pools, failed quote, high slippage, or likely MEV exposure.

Heuristic:

```text
risk_points = price_impact_points + liquidity_points + volatility_points + failure_points
Low: 0-2, Medium: 3-5, High: 6+
```

## Output format

- Route summary
- Pools and legs used
- Price impact explanation
- Slippage risk
- Failure diagnosis if relevant
- Integration suggestions
- Route Risk Score

## Safety checks

- Do not claim a route is optimal without a live quote and timestamp.
- Warn about stale quotes, token decimals, slippage too wide, and sandwich risk.
- Separate UI quote behavior from on-chain execution failure.
- Recommend small test swaps for new or thin tokens.

## Examples

High price impact route:

- Input: 250 SOL to a thin token.
- Observation: route splits across multiple pools, expected output drops quickly with amount.
- Risk: High due to market depth and possible sandwich exposure.
- Suggestion: reduce order size, split execution, improve pool liquidity, or delay until liquidity deepens.

Jupiter route avoids a new Meteora pool:

- Likely causes: fee too high, insufficient active liquidity near price, worse price impact, stale pool state, unsupported token constraints.
- Action: compare quote sizes, check active bins, review fee tier, and test smaller swaps.

## Common mistakes

- Treating slippage as price impact.
- Setting slippage high enough to invite bad execution.
- Ignoring priority fee during congestion.
- Assuming a newly launched pool will automatically receive route flow.

## Escalation and routing notes

- Load `meteora-dlmm.md` if route behavior depends on active DLMM liquidity.
- Load `troubleshooting.md` for failed transactions.
- Load `risk-model.md` for MEV or manipulation risk.
