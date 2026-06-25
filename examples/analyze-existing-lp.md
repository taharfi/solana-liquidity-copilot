# Example: Analyze Existing LP

## Prompt

`/check-lp-health SOL/USDC Meteora DLMM, initial capital $25k, entry price 160, current price 181, range 145-172, fees earned $640, current balances 43 SOL and 9300 USDC, medium risk.`

## Expected response shape

- Mark position out of range above the upper boundary.
- Estimate whether fees offset IL and transaction costs.
- Score LP Health and Capital Efficiency.
- Recommend hold versus rebalance based on outlook and monitoring capacity.
