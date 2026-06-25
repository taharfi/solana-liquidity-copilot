# Risk Model

## Purpose

Surface downside risks, unsafe assumptions, and transparent scoring for Solana liquidity strategies.

## When to use

Use for financial risk, downside scenarios, volatility, impermanent loss, low liquidity, manipulation, MEV, smart contract risk, and unsafe assumptions.

## Required inputs

- Strategy or position being evaluated
- Token pair
- Capital at risk
- Time horizon
- Volatility or price scenario

## Optional inputs

- Pool depth
- Oracle source
- Route data
- Token authority details
- Audit or program information
- User risk tolerance

## Workflow

1. Identify market, protocol, execution, and operational risks.
2. Separate known facts from assumptions.
3. Run downside scenarios.
4. Assign relevant risk labels.
5. Recommend mitigations and monitoring.

## Risk categories

- Market: volatility, gaps, directional inventory, thin liquidity.
- LP economics: IL, fee compression, inactive range, inventory skew.
- Routing: stale quote, price impact, MEV, unsupported tokens, route instability.
- Protocol: smart contract risk, program upgrades, oracle dependencies.
- Token: mint authority, freeze authority, concentration, emissions, vesting.
- Operations: monitoring failures, poor key management, transaction errors.

## Heuristic scores

Volatility risk:

```text
expected_move = daily_volatility * sqrt(days)
range_buffer = range_width_percent / expected_move
High if range_buffer < 1, Medium if 1-2, Low if > 2
```

Route risk:

```text
High if price impact is high, route is unstable, or liquidity is thin.
Medium if one factor is concerning.
Low only when depth, route, and token behavior are all reasonable.
```

Launch Liquidity Risk:

```text
pressure_ratio = expected_launch_volume / initial_liquidity
raise risk when community hype, sniping risk, or token concentration is high
```

## Output format

- Risk summary
- Unsafe assumptions
- Scenario table
- Risk labels
- Mitigations
- Monitoring triggers
- Disclaimer

## Safety checks

- Never frame risk as eliminated.
- Do not infer audits, authorities, or real-time liquidity without evidence.
- Recommend independent review for material capital deployments.
- Include "not financial advice" language where decisions involve capital.

## Examples

Thin liquidity launch:

- $50k initial liquidity and $700k expected first-day volume gives a 14x pressure ratio.
- Risk: High.
- Mitigation: widen launch liquidity, reserve capital, test Jupiter routes, monitor early swaps.

High price impact route:

- Risk may come from trade size, route depth, token volatility, or pool fee settings.
- Mitigation: reduce size, split execution, wait for deeper liquidity, or improve active liquidity near price.

## Common mistakes

- Equating high fee estimates with low risk.
- Ignoring smart contract and token authority risks.
- Treating one successful test transaction as proof of launch readiness.
- Forgetting that LPs can underperform simply holding assets.

## Escalation and routing notes

- Load `liquidity-simulator.md` for quantitative scenario estimates.
- Load `jupiter-routing.md` for route-specific risks.
- Load `lp-health.md` for live position risk.
