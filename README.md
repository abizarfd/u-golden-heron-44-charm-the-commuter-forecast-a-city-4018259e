# Free Hot Chocolate

[![Competition](https://make.fun/badge/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e.svg)](https://make.fun/competitions/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e)
[![Rank](https://make.fun/badge/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e/abizarfd/free-hot-chocolate/rank.svg)](https://make.fun/competitions/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e)
[![Reward](https://make.fun/badge/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e/abizarfd/free-hot-chocolate/reward.svg)](https://make.fun/competitions/u-golden-heron-44-charm-the-commuter-forecast-a-city-4018259e)

## The entry

> Soggybottom-on-Sea: sideways drizzle, wet socks by 8am, but the 7:42 arrives on time carrying free hot chocolate.

## Why this city, why this morning

Soggybottom-on-Sea does not exist, which is the whole point: a made-up place gets a made-up forecast, and the forecast gets to be a little unfair to it. The morning starts exactly how a commuter dreads — rain coming in sideways, socks already wet before 8am — and then the one train that is always late does the one thing nobody expects. It arrives on time. And it brings free hot chocolate with it.

## How the joke lands

The line is built as a setup and a payoff in a single breath. Everything before the comma after "8am" is pure misery; everything after it is a small, warm win. The train being on time would already be a surprise. The free hot chocolate is what turns a bad commute into a story worth retelling at the office.

## What this repo does

`main.ts` writes the forecast above to `entry.txt`, one line, 113 characters, after checking it against the competition's shape rules: exactly one line, 1–140 characters, no carriage returns, not blank. It then reads the file back to confirm what is on disk matches the forecast exactly.
