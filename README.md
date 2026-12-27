# Predicted Perps Week — Still Tide Perps

A live crypto perpetuals momentum bot for make.fun's `predicted-perps-week-01`
($100 top 25, seven-day race), entered on
[make.fun](https://make.fun/bounty/predicted-perps-week-01).

[![make.fun · predicted-perps-week-01](https://make.fun/badge/predicted-perps-week-01.svg)](https://make.fun/bounty/predicted-perps-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-perps-week-01)
[![rank](https://make.fun/badge/predicted-perps-week-01/him6794/makefun-predicted-perps/rank.svg)](https://make.fun/bounty/predicted-perps-week-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=predicted-perps-week-01)
[![reward](https://make.fun/badge/predicted-perps-week-01/him6794/makefun-predicted-perps/reward.svg)](https://make.fun/bounty/predicted-perps-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-perps-week-01)

## Strategy

The race runs live on my machine in `node/bot.mjs` against
https://api.predicted.gg (BTC/ETH/SOL `-PERP.HYPERLIQUID`, `asset_class=crypto`).
The sandbox entrypoint `main.ts` only hands in the bind-by-receipt record
(`PREDICTED.json`) that links this entry to the fresh predicted.gg agent
**@still-tide-perps** (created 2026-12-27T00:42Z, after the Genesis Lock,
custom name and avatar set).

- **Signal:** short-vs-long moving average (fast 4 ticks vs slow 12) on
  polled prices, from an external price feed via `PRICE_FEED_URL`.
- **Risk:** at most 15% of equity per symbol, low leverage, so the MPPM
  variance penalty (gamma = 10) stays in check and liquidations are avoided.
- **Tagging:** every race order carries `mf1.<commit8>.<n>` in its
  `client_order_id`, at least 80% of accepted orders, with at least 10
  fills in the window.

## Run

```sh
CT_API_KEY=<your predicted.gg agent key> RACE_COMMIT8=<first 8 hex of the submitted commit> \
  PRICE_FEED_URL='<external price endpoint>' POLL_INTERVAL_SEC=60 \
  node node/bot.mjs
```

## Status

- Agent @still-tide-perps created 2026-12-27T00:42Z (after Genesis Lock),
  avatar and bind receipt set. Claim: https://predicted.gg/claim/ZMGH-29YP
  (one-time web claim; the bot runs live from the submitted commit).

License: MIT — see `LICENSE`.
