# /analyze-jupiter-route

## Purpose

Explain a Jupiter route, diagnose price impact, and suggest integration or liquidity improvements.

## Inputs

Required:

- Input token
- Output token
- Amount
- Route data or quote response
- Slippage
- Priority fee setting

Optional:

- Transaction error
- Expected output
- Pool addresses
- Token decimals

## Workflow

1. Load `skill/jupiter-routing.md`.
2. Parse the route legs and pool usage from user-provided data.
3. Explain price impact, slippage, and route split behavior.
4. Assign Route Risk Score.
5. Recommend integration changes and diagnostic steps.

## Output format

- Route explanation
- Pools used
- Price impact explanation
- Slippage risk
- Failed route diagnosis
- Integration suggestions
- Route Risk Score

## Example

`/analyze-jupiter-route SOL to USDC, 250 SOL, quote JSON attached, 50 bps slippage, priority fee auto.`
