# Meteora DLMM

## Purpose

Design and review Meteora DLMM liquidity strategies, including bin step, fee mode, active range, launch liquidity, and monitoring.

## When to use

Use for Meteora DLMM pools, bins, bin step, dynamic fees, pool launch, liquidity range, narrow versus wide liquidity, and DLMM-specific strategy.

## Required inputs

- Token pair
- Token category or market maturity
- Current or intended launch price
- Target liquidity
- Expected volume
- Expected volatility
- Risk preference

## Optional inputs

- Existing bin step
- Fee mode or base fee
- Price range
- Inventory split
- Treasury or market maker constraints
- Live Meteora pool data supplied by the user

## Workflow

1. Classify the pair: stable, major, volatile established, or new speculative token.
2. Choose bin step based on volatility and trade size expectations.
3. Choose fee posture: lower for routing competitiveness, higher or dynamic for volatility compensation.
4. Allocate liquidity across active, support, and discovery ranges.
5. Define monitoring triggers for out-of-range, volume drops, fee changes, or route degradation.

## DLMM design heuristics

Bin step:

- Very tight: stable or correlated pairs where price movement is small.
- Tight to medium: SOL/USDC-like pairs with strong volume and active monitoring.
- Medium to wide: volatile tokens, new launches, or teams with limited monitoring.
- Wide: meme launches, thin markets, and high volatility discovery phases.

Range allocation:

```text
active_tranche = 40-70% near current price
support_tranche = 20-40% below current price or launch price
discovery_tranche = 10-30% wider range for volatility absorption
```

Fee posture:

- Lower fees improve Jupiter routing competitiveness but may underprice volatility.
- Higher fees compensate LPs but can push routes to Orca, Raydium, or other venues.
- Dynamic fees can help volatile markets but require monitoring because trader experience may change.

## Output format

- Recommended DLMM setup
- Suggested bin step class
- Fee mode and rationale
- Liquidity range and tranche allocation
- Launch or migration plan
- Monitoring checklist
- Warnings and assumptions

## Safety checks

- Warn when launch liquidity is too thin for expected volume.
- Flag wide spreads, high price impact, and likely sniping volatility.
- Do not imply a bin step guarantees yield.
- Recommend small test transactions and quote checks through Jupiter before public launch.

## Examples

SOL/USDC LP:

- Pair class: major volatile.
- Suggested posture: tight to medium bins, competitive fee, range wide enough for expected weekly volatility.
- Monitoring: daily range check, fee versus IL check, and Jupiter route share review.

New meme token with $50k liquidity:

- Pair class: speculative launch.
- Suggested posture: medium to wide bins, dynamic or volatility-aware fee, split liquidity across active and protective ranges.
- Warning: price discovery can move beyond range quickly; do not deploy all treasury liquidity at one narrow launch price.

## Common mistakes

- Using stablecoin-style tight bins for volatile launch tokens.
- Deploying all liquidity in one narrow active range.
- Setting fees so high that Jupiter routes around the pool.
- Ignoring inventory skew after large directional moves.

## Escalation and routing notes

- Load `token-launch-liquidity.md` for founder launch planning.
- Load `liquidity-simulator.md` for fee and IL scenario comparisons.
- Load `lp-health.md` for existing position review.
