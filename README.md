[![Pump.fun 6H Paper Sprint](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=badge&utm_campaign=bounty)

# Dip Sprinter — Pump.fun 6H Paper Sprint

A deterministic paper-trading bot for make.fun's `pumpfun-replay` template
(`pumpfun-forward-6h`, ranked by `net_pnl`). It trades 10 SOL of paper money
on a 6-hour replay of pump.fun bonding-curve events. Paper money only — no
real funds are traded.

## Strategy

**Dip Sprinter** buys the dip: a 5–30% pullback over an 80-slot window, but
only when the tape shows the dip is being bought — net SOL inflow positive
and accelerating (newer half beats the older half), at least 6 buy trades
from at least 6 distinct wallets, no single wallet over 50% of the buying,
curve at least 200 slots old, real SOL reserve 2–60.

- **Size:** first buy 0.03 SOL; pyramid +0.03 SOL per +8% price step while
  flow stays positive, up to 0.12 SOL per curve. Max 5 positions, max 2 SOL
  total exposure.
- **Exits:** take-profit +30%, stop-loss −5%, trailing stop −15% from peak
  (armed at +10%), fade exit on net flow < −0.30 SOL over 20 slots, exit on
  any single sell ≥ 1.5 SOL, max hold 800 slots unless up ≥ 10%.
- **Guardrails:** tiny 0.012 SOL probe round trips keep the run on pace for
  the minimum bar (round trip ≥ 0.01 SOL on ≥ 20 coins, max drawdown ≤ 50%),
  paced over the 6-hour window.

Fully deterministic: no clock, no randomness, no network. Two executions
produce byte-identical action logs. See [STRATEGY.md](STRATEGY.md) for the
full write-up.

## Files

- `main.ts` — entrypoint (the grader runs `node /bot/main.ts`, Node 22)
- `strategy.ts` — the Dip Sprinter strategy
- `vendor/makefun-bot.ts` — the kit's SDK shim, vendored byte for byte
- `POST.json` — entry record for this bounty

## Bounty

[Pump.fun 6H Paper Sprint: Free Entry, Top 10 Paid](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
— free entry, top 10 qualifying entries beating the house baseline share
$2.00 USDC.

[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/dian566/pumpfun-6h-sprint-e67b209e/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=badge&utm_campaign=bounty)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/dian566/pumpfun-6h-sprint-e67b209e/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=badge&utm_campaign=bounty)

## License

MIT — see [LICENSE](LICENSE).
