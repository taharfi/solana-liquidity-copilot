# solana-liquidity-copilot

Progressively-loaded Solana AI Kit skill for designing, simulating, analyzing, and operating liquidity strategies across Jupiter routing and Meteora DLMM.

## Problem statement

Solana teams often make liquidity decisions with incomplete context: a token needs launch liquidity, a Meteora DLMM pool needs bin and range parameters, or a Jupiter swap route looks surprising under volatile market conditions. These decisions mix engineering integration, market structure, smart contract risk, and founder communication.

## Why this matters

Poor liquidity design can create bad routes, thin books, excessive price impact, avoidable impermanent loss, failed swaps, and confused users. A structured AI skill gives builders a repeatable way to surface assumptions, estimate tradeoffs, and prepare safer launch or LP operating plans.

## Who it is for

- Solana builders integrating Jupiter swaps
- Founders preparing token liquidity launches
- DeFi engineers designing Meteora DLMM pools
- LPs monitoring concentrated liquidity positions
- Analysts comparing route, fee, volatility, and IL risk

## Features

- Progressive routing from `skill/SKILL.md` into focused files
- Meteora DLMM pool design frameworks
- Jupiter route and quote review guidance
- Heuristic liquidity simulation models
- Token launch liquidity planning
- LP health scoring from position inputs
- Rebalance urgency assessment
- Risk model and troubleshooting references
- Command specs for six common workflows
- Lightweight Node.js validation tests

## Supported workflows

- `/simulate-liquidity`
- `/design-meteora-pool`
- `/analyze-jupiter-route`
- `/plan-token-launch`
- `/check-lp-health`
- `/rebalance-position`

## Installation

Clone or copy this repository, then run:

```bash
chmod +x install.sh
./install.sh /path/to/ai-kit-compatible-directory
```

The installer copies `skill/`, `commands/`, `agents/`, and `rules/` into the target directory. It does not download dependencies or execute remote code.

## Usage examples

Ask for a token launch plan:

```text
/plan-token-launch token category meme, 1B supply, $2M target FDV, $50k initial liquidity, high launch volume, 8k community members, 12% treasury allocation, medium risk tolerance.
```

Analyze a Jupiter route:

```text
/analyze-jupiter-route SOL to USDC, 250 SOL input, quote response attached, 50 bps slippage, priority fee auto.
```

Check LP health:

```text
/check-lp-health SOL/USDC Meteora DLMM, range 145-172 USDC, current price 181, fees earned $640, initial capital $25k, current balances attached.
```

## Folder structure

```text
solana-liquidity-copilot/
|-- README.md
|-- LICENSE
|-- install.sh
|-- package.json
|-- skill/
|-- commands/
|-- agents/
|-- rules/
|-- examples/
`-- tests/
```

## Design principles

- Keep `SKILL.md` concise and route to focused files only when relevant.
- Treat every calculation as an estimate unless live data is supplied.
- Prefer clear decision frameworks over false precision.
- Surface assumptions, missing inputs, and operational risks.
- Be founder-friendly while staying engineering-focused.

## Limitations

This package does not fetch live on-chain data, Jupiter quotes, Meteora pool states, wallet balances, or token metadata by itself. Real-time APR, fee estimates, and route quality require live API or user-provided data. Heuristic models here are useful for scenario analysis, not guarantees.

## Safety disclaimer

This skill provides engineering and strategy support, not financial advice. Liquidity provision can lose money through impermanent loss, volatility, thin liquidity, MEV, failed transactions, smart contract bugs, governance changes, or adverse routing behavior. Test with small transactions, monitor after deployment, and seek independent review for production launches.

## Contribution guide

Contributions should keep the package dependency-light, markdown-first, and practical. Prefer small focused additions to command specs, examples, formulas, or routing notes. Run tests before submitting:

```bash
npm test
```

## License

MIT. See `LICENSE`.
