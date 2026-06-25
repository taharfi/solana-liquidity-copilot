# Token Launch Liquidity

## Purpose

Plan founder-friendly launch liquidity for new Solana tokens using Meteora DLMM and Jupiter routing considerations.

## When to use

Use when a team is launching a token, selecting initial liquidity, choosing pool design, setting launch ranges, or preparing monitoring and communications.

## Required inputs

- Token category
- Supply
- Target FDV
- Initial liquidity budget
- Expected launch volume
- Community size
- Treasury allocation
- Risk tolerance

## Optional inputs

- Launch price
- Vesting or emissions schedule
- Market maker participation
- Existing pools
- Anti-sniping constraints
- Regulatory or jurisdictional limitations

## Workflow

1. Translate FDV and supply into launch price assumptions.
2. Compare initial liquidity budget to expected launch volume.
3. Classify launch risk.
4. Design Meteora DLMM liquidity tranches.
5. Prepare Jupiter routing checks and public launch monitoring.
6. Provide founder-friendly explanation and execution checklist.

## Launch Liquidity Risk

Low:

- Liquidity is large relative to expected first-day volume.
- Community demand is predictable.
- Token category has moderate volatility.

Medium:

- Liquidity supports normal swaps but may stress under launch spikes.
- Price discovery is likely but not extreme.

High:

- Meme or speculative launch, thin liquidity, large community hype, high first-hour volume, or all liquidity concentrated narrowly.

## Planning heuristics

Liquidity pressure:

```text
pressure_ratio = expected_launch_daily_volume / initial_liquidity_budget
Low: < 2x, Medium: 2x-8x, High: > 8x
```

Tranche plan for volatile launches:

```text
40-60% active launch range
20-35% lower support range
10-25% upper discovery range
reserve 10-25% for post-launch rebalancing when treasury policy allows
```

## Output format

- Launch liquidity plan
- Meteora DLMM recommendation
- Jupiter routing considerations
- Anti-sniping and volatility considerations
- Post-launch monitoring checklist
- Founder-friendly explanation
- Launch Liquidity Risk

## Safety checks

- Warn when liquidity budget is low versus expected launch volume.
- Avoid suggesting manipulative market behavior.
- Recommend public communication that does not promise price outcomes.
- Recommend dry runs, test transactions, and emergency monitoring.

## Examples

Meme token launch with $50k liquidity:

- Category: meme, high volatility.
- Risk: High if expected launch volume exceeds $400k.
- Plan: use medium to wide bins, split active and protective tranches, reserve some liquidity for post-launch repositioning.
- Jupiter: test quotes at small, medium, and large order sizes before announcements.

Gaming token launch:

- Category: gaming, medium volatility if community has vesting clarity.
- Plan: moderate range around launch price, avoid very high fees, monitor route quality and community swap failures.

## Common mistakes

- Deploying all liquidity before observing first-hour behavior.
- Creating a pool that looks deep only at one price.
- Ignoring how Jupiter route quality affects user trust.
- Using launch FDV as if it were stable market depth.

## Escalation and routing notes

- Load `meteora-dlmm.md` for concrete bin and range choices.
- Load `jupiter-routing.md` for route checks.
- Load `risk-model.md` for downside scenarios.
