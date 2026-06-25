# /design-meteora-pool

## Purpose

Design a Meteora DLMM pool or position for a token pair.

## Inputs

Required:

- Token pair
- Launch stage
- Target liquidity
- Expected volatility
- Expected volume
- Token type
- Risk preference

Optional:

- Launch price
- Bin step preference
- Fee tier preference
- Treasury reserve
- Competing pool data

## Workflow

1. Load `skill/meteora-dlmm.md`.
2. Load `skill/token-launch-liquidity.md` if launch stage is pre-launch or first week.
3. Classify token and volatility profile.
4. Recommend bin step class, fee mode, and range allocation.
5. Include monitoring checklist and warnings.

## Output format

- Recommended Meteora DLMM setup
- Suggested bin step
- Fee mode
- Liquidity range
- Launch liquidity plan
- Monitoring checklist
- Warnings

## Example

`/design-meteora-pool BONKLIKE/USDC, launch stage new, $50k liquidity, high volatility, $500k expected daily volume, meme, medium risk.`
