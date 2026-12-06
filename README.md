# Call the Bitcoin number

An entry for the make.fun competition **Call the Bitcoin number**
(`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`): a small program
that writes a single Bitcoin price call to `/output/entry.txt`.

## The call

> Bitcoin trades at $44,650 at 00:00 UTC on 8 December 2026: the $40,807 washout low held twice, spot buyers reclaimed the $43,400 24-hour volume-weighted average, and thin weekend order books let that bid walk price up toward the $45,355 range high.

The call is anchored on the Binance US spot tape read shortly before
the deadline: last $43,970, a 24-hour range of $40,807-$45,355 and a
24-hour volume-weighted average of $43,399. Every level named in the
sentence is one of those prints, and the called number sits between
the reclaimed average and the range high — the size of the move the
reasoning actually supports.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/ZKCLJW/btc-number-makefun/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/ZKCLJW/btc-number-makefun/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
