# /simulate-liquidity

## Purpose

Simulate and compare Solana liquidity strategies using user-provided assumptions.

## Inputs

Required:

- Token pair
- Starting capital
- Expected daily volume
- Expected volatility
- Time horizon
- Risk tolerance
- Pool type

Optional:

- Bin step
- Fee tier
- Current price
- Expected LP share
- Rebalance cost estimate

## Workflow

1. Load `skill/liquidity-simulator.md`.
2. Ask for missing required inputs if the simulation cannot be bounded.
3. Build conservative, base, and aggressive scenarios.
4. Estimate fees, IL risk, capital efficiency, and rebalance cadence.
5. Return a recommendation with assumptions and limitations.

## Output format

- Inputs and assumptions
- Strategy comparison
- Expected fees
- IL risk
- Rebalancing frequency
- Capital efficiency
- Recommended configuration
- Limitations

## Example

`/simulate-liquidity SOL/USDC, $25k capital, $1.2M daily volume, 4% daily volatility, 30 days, medium risk, Meteora DLMM, medium bin step, dynamic fee.`
