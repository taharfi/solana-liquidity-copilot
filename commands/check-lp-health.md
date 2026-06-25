# /check-lp-health

## Purpose

Evaluate an existing LP position and produce a health score with action guidance.

## Inputs

Required:

- LP position details
- Current price
- Range or bins
- Fees earned
- Initial capital
- Current token balances

Optional:

- Historic prices
- Entry price
- Pool volume
- Rebalance history
- Risk tolerance

## Workflow

1. Load `skill/lp-health.md`.
2. Determine range status and inventory skew.
3. Estimate IL and fee profitability when enough data is available.
4. Assign LP Health Score and Capital Efficiency Score.
5. Recommend hold, rebalance, widen, migrate, reduce, or exit.

## Output format

- Position status
- In range or out of range
- IL estimate
- Fee profitability estimate
- Capital efficiency
- Risk score
- Action recommendation

## Example

`/check-lp-health SOL/USDC Meteora DLMM, range 145-172, current price 181, fees $640, initial capital $25k, current balances 43 SOL and 9300 USDC.`
