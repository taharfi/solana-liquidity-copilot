# Liquidity Simulator

## Purpose

Compare Solana liquidity strategies with transparent heuristic estimates for fees, impermanent loss, volatility risk, utilization, capital efficiency, and rebalance needs.

## When to use

Use for `/simulate-liquidity`, strategy comparisons, APR-style estimates, fee projections, capital allocation questions, volatility modeling, and "should I LP?" decisions.

## Required inputs

- Token pair
- Starting capital
- Expected daily volume
- Expected volatility
- Time horizon
- Risk tolerance
- Pool type

## Optional inputs

- Bin step or range width
- Fee tier or dynamic fee assumptions
- Current price and target range
- Expected volume share captured
- Rebalance cost
- User-provided live pool data

## Workflow

1. Normalize inputs into scenarios: conservative, base, aggressive.
2. Identify missing data and state assumptions.
3. Estimate volume capture, expected fees, IL risk, utilization, and capital efficiency.
4. Compare Meteora DLMM against alternatives such as Orca, Raydium, or passive holding only when useful.
5. Recommend configuration, monitoring cadence, and conditions that invalidate the plan.

## Heuristic models

Fee estimate:

```text
captured_volume = expected_daily_volume * estimated_volume_capture
daily_fees = captured_volume * fee_rate * lp_share
period_fees = daily_fees * time_horizon_days
```

Impermanent loss approximation for a 50/50 constant-product reference:

```text
price_ratio = future_price / entry_price
il = (2 * sqrt(price_ratio) / (1 + price_ratio)) - 1
```

For DLMM or concentrated ranges, increase IL risk when price spends time near edges or outside range.

Utilization score:

```text
utilization_score = 100 * active_liquidity_near_price / total_position_liquidity
```

Capital Efficiency Score:

```text
score = clamp(0, 100, utilization_score * fee_capture_quality * range_fit)
```

Volatility risk:

```text
range_coverage = range_width_percent / expected_period_volatility_percent
volatility_risk = High if range_coverage < 1.0, Medium if 1.0-2.0, Low if > 2.0
```

## Output format

- Strategy comparison table
- Expected fees by scenario
- IL risk estimate
- Capital Efficiency Score
- Rebalance frequency estimate
- Recommended configuration
- Assumptions and limitations

## Safety checks

- Do not call estimates APR unless annualization is clearly labeled and not live.
- Show downside cases where volume is lower and volatility is higher.
- Note that high fee tiers can reduce routing competitiveness.
- Warn when expected volume or LP share is guessed.

## Examples

New meme token with $50k liquidity:

- Base: $50k capital, $300k daily volume, 1% LP share, 80 bps fee, 14 days.
- Fee estimate: $300k * 1% * 0.8% * 14 = $336 before IL and rebalances.
- Risk: High if volatility can move beyond range in hours.
- Recommendation: split liquidity into a narrow active tranche and wider defensive tranche.

SOL/USDC DLMM LP:

- Use current SOL price, selected bin step, expected daily volatility, and range.
- Prefer medium or wider range if user cannot monitor daily.
- Narrow ranges can improve fees but raise out-of-range and rebalance risk.

## Common mistakes

- Treating quoted APR as stable.
- Ignoring out-of-range time.
- Forgetting transaction costs and operational load.
- Assuming Jupiter will route through a pool with poor depth or high price impact.

## Escalation and routing notes

- Load `meteora-dlmm.md` for bin step, fee mode, or DLMM range design.
- Load `risk-model.md` for downside analysis.
- Load `rebalance-advisor.md` if the output implies active management.
