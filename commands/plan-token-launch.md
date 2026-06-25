# /plan-token-launch

## Purpose

Create a token launch liquidity plan with Meteora and Jupiter considerations.

## Inputs

Required:

- Token category
- Supply
- Target FDV
- Initial liquidity budget
- Expected launch volume
- Community size
- Treasury allocation
- Risk tolerance

Optional:

- Launch price
- Vesting schedule
- Market maker constraints
- Existing pool plan

## Workflow

1. Load `skill/token-launch-liquidity.md`.
2. Load `skill/meteora-dlmm.md` for DLMM setup.
3. Estimate pressure ratio and Launch Liquidity Risk.
4. Produce launch liquidity tranches and monitoring plan.
5. Explain the plan in founder-friendly language.

## Output format

- Launch liquidity plan
- Meteora pool recommendation
- Jupiter routing considerations
- Anti-sniping and volatility considerations
- Post-launch monitoring checklist
- Founder-friendly explanation

## Example

`/plan-token-launch meme, 1B supply, $2M target FDV, $50k liquidity, $600k expected launch volume, 8k community, 12% treasury, medium risk.`
