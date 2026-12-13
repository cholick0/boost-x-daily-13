# boost-x-daily-13

[![make.fun](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/cholick0/boost-x-daily-13/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/cholick0/boost-x-daily-13/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

Entry repository for the make.fun "Boost make.fun's newest posts on X"
bounty of 13 December 2026. The entry itself is the list of X post
addresses in `POSTS.json` at the root of this repository: up to four
posts, each quoting or replying to a different recent post from
@makefunai.

`main.ts` (Node 22, standard library only, no network) is the small
program the grader runs. It reads `POSTS.json` from the bot directory
(`MAKEFUN_BOT_DIR`, defaulting to its own folder), checks that the
file holds an object with a `posts` array of at most four X post
addresses, and writes that list into the output directory
(`MAKEFUN_OUTPUT_DIR`, defaulting to `out/`) as `POSTS.json`. It
creates the output folder only when it is missing and never deletes
it, and it emits exactly the same bytes on every run.

Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
