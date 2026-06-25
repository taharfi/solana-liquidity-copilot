# Jupiter API Assumptions

- A Jupiter quote is time-sensitive and can change before execution.
- Price impact is not the same as slippage tolerance.
- High slippage can expose users to poor execution and MEV.
- Route selection depends on liquidity depth, fees, token support, and route constraints.
- Do not claim route optimality without a live quote and timestamp supplied by the user or integration.
