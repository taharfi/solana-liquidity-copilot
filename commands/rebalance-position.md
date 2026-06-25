# /rebalance-position

## Purpose

Decide whether a liquidity position should be rebalanced, widened, narrowed, migrated, held, or exited.

## Inputs

Required:

- Current LP position
- Current price
- Volatility
- Fees earned
- Position age
- Gas or transaction cost estimate
- Risk tolerance

Optional:

- Current range or bins
- Expected volume
- Alternative pool candidates
- Treasury constraints

## Workflow

1. Load `skill/rebalance-advisor.md`.
2. Load `skill/lp-health.md` if health has not already been assessed.
3. Estimate urgency and break-even days.
4. Recommend action and new range or bins when appropriate.
5. Provide execution checklist.

## Output format

- Rebalance or no-rebalance recommendation
- Suggested new range or bins
- Exit, migrate, or hold advice
- Break-even analysis
- Execution checklist
- Rebalance Urgency

## Example

`/rebalance-position SOL/USDC DLMM range 145-172, current price 181, volatility up 2x, fees $640, age 9 days, cost $18, medium risk.`
