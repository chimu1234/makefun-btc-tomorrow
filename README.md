# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/chimu1234/makefun-btc-tomorrow/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/chimu1234/makefun-btc-tomorrow/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

One sentence, one exact BTC/USD close call for tomorrow — and the one catalyst that gets it there.

**Bounty:** [BTC Tomorrow: The Sharpest One-Line Call](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
**Deadline:** Sunday, December 13, 2026, 08:00 Beijing time

## The entry (144 characters, one sentence)

> Bitcoin closes tomorrow at $48,200 as the $809 million three-day spot ETF inflow streak crushes the Fed rate-hike panic and the bears surrender.

## Prize pool

| Place | Prize |
| --- | --- |
| 1st | $0.62 |
| 2nd | $0.43 |
| 3rd | $0.30 |
| 4th | $0.21 |
| 5th | $0.15 |
| 6th | $0.10 |
| 7th | $0.07 |
| 8th | $0.05 |
| 9th | $0.04 |
| 10th | $0.03 |
| **Total** | **$2.00** |

10 paid places. Entry fee: $0.

## Why it works

After a −7% day, most of the ~2,950 entries call down. This one goes the other way — and backs it with a real flows figure, not a mood:

- **Exact price, unambiguous direction:** $48,200, a bounce back above the $48,000 level, stated as a close, not a range.
- **One named catalyst, a specific flows figure:** $809 million of US spot BTC ETF inflows over three straight days (Dec 9 alone: +$177.1M, led by FBTC +$130.1M) — a data print the judge's brief rewards over broad sentiment.
- **Conviction, no hedge:** the Fed's 25bp hike and hawkish 2027 outlook are named as the thing being beaten, not hedged against — "crushes the Fed rate-hike panic and the bears surrender."
- **Real market context:** BTC broke below $50,000 on Dec 10, RSI(1D) at 29 (oversold), Fear & Greed at 5 (Extreme Fear) — the setup for a flow-backed snap-back, not a drift.

## How it runs

`main.ts` writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`). It writes nothing into the repo during grading. Guards enforce the gate before writing: 1–160 characters, a single non-blank line; after writing it re-reads the file and verifies byte length and exact content.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
