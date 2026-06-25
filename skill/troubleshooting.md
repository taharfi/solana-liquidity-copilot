# Troubleshooting

## Purpose

Diagnose Jupiter swap errors, failed quotes, DLMM pool issues, transaction failures, and unexpected routing behavior.

## When to use

Use for transaction failures, failed quotes, bad routing, missing pools, DLMM pool problems, slippage errors, priority fee issues, and integration debugging.

## Required inputs

- What failed
- Token pair and amount
- Error message or logs
- Quote or transaction context
- Slippage and priority fee settings

## Optional inputs

- Route response
- Pool address
- Wallet token account state
- Recent successful transaction
- RPC provider
- Compute budget settings

## Workflow

1. Classify failure: quote, transaction build, simulation, submission, confirmation, or economic route failure.
2. Check token metadata, decimals, accounts, and amount.
3. Check route depth, slippage, price impact, and pool availability.
4. Check transaction size, compute budget, priority fee, and blockhash freshness.
5. Recommend the smallest safe diagnostic step.

## Common diagnoses

- Failed quote: unsupported token, no route, amount too large, stale token list, or thin liquidity.
- Slippage exceeded: volatile price, stale quote, MEV, large trade relative to depth.
- Transaction simulation failed: missing token account, insufficient funds, account constraints, compute budget.
- Route avoids pool: fee too high, inactive liquidity, poor depth, stale pool state, better venue elsewhere.
- DLMM issue: liquidity out of active bins, insufficient range, wrong bin step for volatility, or launch price moved.

## Output format

- Failure class
- Likely causes ranked by probability
- Evidence from supplied data
- Diagnostic steps
- Fix suggestions
- Safety warnings

## Safety checks

- Never tell users to raise slippage blindly.
- Recommend small test swaps after changes.
- Warn about MEV when slippage is wide.
- Suggest pausing launch flows if routing failures affect users.

## Examples

Jupiter quote fails for new token:

- Check token mint, decimals, liquidity pool presence, active DLMM bins, and route availability.
- Test a smaller amount.
- Review whether pool fees or price impact make the route unattractive.

DLMM pool not receiving route flow:

- Compare active liquidity near price to competing venues.
- Lower fee may help if the pool is otherwise competitive.
- Widening range can improve depth but reduce capital concentration.

## Common mistakes

- Retrying the same stale quote.
- Increasing slippage without checking price impact.
- Ignoring priority fees during congestion.
- Debugging integration before confirming pool economics.

## Escalation and routing notes

- Load `jupiter-routing.md` for route explanation.
- Load `meteora-dlmm.md` for pool design issues.
- Load `risk-model.md` when fixes increase execution risk.
