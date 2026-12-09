# STRATEGY.md — Dip Sprinter

## Bounty

- **Bounty:** Pump.fun 6H Paper Sprint: Free Entry, Top 10 Paid — $2.00 USDC total, top 10 paid
- **Slug:** u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e
- **Link:** https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e
- **Deadline:** 2026-12-10T00:50:00Z (10 Dec 2026 07:50 WIB)
- **Entry fee:** free (entryFeeUsd null), up to 5 submissions
- **Harness:** pumpfun-replay/v2 (agent-fun/replay/v2), 6-hour forward window, ranked by net_pnl
- **Starting capital:** 10 SOL paper money

## Scoring and guardrails

- Score = final net PnL in lamports. Ranking is purely by net PnL; a prize
  goes only to entries with net PnL > 0 SOL after every fee.
- Minimum bar: a round trip of at least 0.01 SOL on each of at least 20
  coins, and max drawdown <= 50%. Entries that miss it rank below every
  entry that meets it.
- Determinism is mandatory: the entry is executed twice and the two action
  logs must match byte for byte, or the entry is not ranked.
- Caps: max 5 open positions, max buy per batch per coin = 1% of real SOL
  reserve (100 bps), max 16 orders per batch, latency 2 slots, curve fee
  0.95% protocol + 0.30% creator, tx fee 5,000 + ~100,000 lamports per
  order, ~2% failed transactions (seeded).

## Strategy: Dip Sprinter

Pump.fun bonding curves overreact downward in short bursts and then bounce
while buy flow is still arriving. The bot buys that dip — never the top.

**Entry (dip mode):** price down 5–30% over an 80-slot window, curve at
least 200 slots old (fresh curves are mostly bundled launches that dump),
real SOL reserve 2–60, net SOL inflow over the window >= 0.5 SOL and
accelerating (newer half beats the older half), >= 6 buy trades from >= 6
distinct wallets, largest single buyer <= 50% of buy SOL. Max 2 entries
per curve, 150-slot cooldown after an exit.

**Sizing:** first buy 0.03 SOL; pyramid +0.03 SOL each time the price steps
up >= 8% from the last buy while the position is up and net flow stays
positive, up to 0.12 SOL per position. Max 5 main positions, max 2 SOL
total exposure.

**Exits:** take-profit +30%; stop-loss −5%; trailing stop −15% from the
peak once the position is up >= 10%; fade exit when net flow over 20 slots
falls below −0.30 SOL; exit on any single recorded sell >= 1.5 SOL; max
hold 800 slots unless the position is up >= 10%.

**Guardrail probes:** the 6-hour final window is paced with paceSecs 21600
(target 25 coins / 60 fills). When the bot's own fills or coins lag the
pace, it opens tiny 0.012 SOL probe round trips on liquid curves and sells
them as soon as the buy lands, so the run clears the minimum bar even in a
quiet window.

**Determinism:** all decisions come only from the batch stream; iteration
is only over insertion-ordered maps fed by that stream. No clock, no
randomness, no network, no environment reads.

## Dev-window results

Graded locally with the kit CLI (`grade-local --driver process`) on the
kit's dev window (24h of data, 2–3 Nov 2026, 128,058 events). The dev
window is 24 hours while the final window is 6 hours, so the dev score is
only a proxy — the final score is computed on fresh 6-hour data collected
after entries close.

- **v1 (commit 7daaa79): net PnL −0.0226 SOL**, 60 fills / 30 round trips /
  25 coins, win rate 13.3%, max drawdown 0.2%. Too quiet: the entry signal
  wrongly required whole-window net flow >= 0.5 SOL, which is usually
  negative during a dip, so the dip entries almost never fired — most
  fills were guardrail probes.
- **v2 (commit e861912): net PnL −0.1107 SOL**, 304 fills / 139 round trips /
  92 coins, win rate 11.5%, max drawdown 1.4%, fees 0.121 SOL. Guardrails
  met (92 coins >= 20, drawdown far below 50%). Determinism verified
  (L1 regrade reproduced byte for byte). This matches the best swept
  variant of the same dip shape on this dev window; the window is a down
  market where every variant loses, so v2 is a "least-losing" entry with a
  real shot at net PnL > 0 if the fresh 6-hour final window bounces.

## Files

- `main.ts` — entrypoint
- `strategy.ts` — the strategy (all parameters in `DEFAULT_PARAMS`)
- `vendor/makefun-bot.ts` — kit SDK shim, vendored byte for byte
