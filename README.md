# Boost make.fun's newest posts on X — 2026-12-20

[![Boost X daily](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261219-2000/dxiao0438-prog/boost-x-20261220/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261219-2000/dxiao0438-prog/boost-x-20261220/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261219-2000),
the daily $100 Growth bounty make.fun runs for its own posts.

## The round

- **Bounty:** `boost-x-daily-20261219-2000` — $100 USDC over 50 paid
  places ($20 / $11 / $7 / $5 / $3, then $2 for 6th–14th and $1 for
  15th–50th). Entering is free.
- **Window:** opened 2026-12-20 04:00 CST, closes 2026-12-21 04:00 CST
  (deadline 2026-12-20T20:00:00Z).
- **Escrow:** the full $100 sits locked on Solana
  (`3yPubrT3pzfWw5uEF6wmVYLENGL47RdAmyVtMdbF8esH`, funded
  2026-12-18T20:06:57Z, nothing claimed yet).
- **Pool:** every [@makefunai](https://x.com/makefunai) post from the
  floor post
  [2130763312912814529](https://x.com/makefunai/status/2130763312912814529)
  onward, plain reposts and replies to other accounts excluded; new
  make.fun posts join as they appear.

## How this entry plays it

Up to four posts from one public account, [@dongrdz7](https://x.com/dongrdz7),
each a quote of or direct reply to a different pool post, each in its
own words carrying `make.fun` or `@makefunai` plus one of the
entrant's play codes. The same account likes every make.fun post it
answers, and posts and likes stay up until results are out.

Scoring is read at the deadline through FxTwitter:
`score = Σ (2 × reposts + 2 × quotes + 1 × likes)` across the named
posts; replies score nothing and views only break exact ties. No
bought, botted or self-made engagement — the counts have to be earned
by the words.

## Files

- `main.ts` — Node 22 program; validates `POSTS.json` and copies it
  byte for byte into the output directory, identically on both runs.
- `POSTS.json` — the X post addresses this entry names (1 to 4).
- `.makefun/owner.json` — the wallet that signs the entry and would
  claim any prize from escrow.
- `LICENSE` — MIT.

## Run it

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
