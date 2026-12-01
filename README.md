[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/matcha-le/boostx-dec01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/matcha-le/boostx-dec01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

# Boost X — Dec 1

An entry for make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261201-0600) bounty (1 Dec 2026, 13:00 WIB – 2 Dec 2026, 13:00 WIB). Pot $100 across 50 paid places; 1st place $20.

**Status:** template — the 4 post slots in `POSTS.json` are still unfilled. Wok posts the 4 quote posts on X himself; the guard fills in their addresses here before the check and submit. Deadline 2 Dec 2026, 13:00 WIB.

## The entry is the posts

Up to 4 posts from [@aghsagita3](https://x.com/aghsagita3) on X, each one a quote of — or a direct reply to — a different post from [@makefunai](https://x.com/makefunai)'s pool. The pool is every @makefunai post from the floor post on:

- Floor post: https://x.com/makefunai/status/2127044154693984262

A plain repost does not count (it has no address to hand in), and neither does a reply to someone else's reply under a make.fun post, or a post that only links a make.fun post. Each of the 4 posts quotes or replies to a *different* pool post, in its own words, carrying make.fun (written out or as a link) and/or the tag `@makefunai`, plus one of the entry's play codes. Posts stay up and public until the results are out.

Score = likes + 2 × reposts + 2 × quotes, summed over the 4 posts; views break exact ties. The house reads every post's counts through FxTwitter at the deadline — that reading decides the places.

## Files

- `POSTS.json` — the 4 post addresses, `{"posts": ["https://x.com/<handle>/status/<id>", …]}`. Still a template (`TO_BE_FILLED_1` … `TO_BE_FILLED_4`) until Wok posts and the guard fills it in.
- `main.ts` — validates `POSTS.json` (1–4 well-formed X post addresses, no repeats) and copies it to the output directory. While the slots are still unfilled it reports "awaiting Wok's URLs" and exits 0; anything else malformed is a hard failure. Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts from X.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later, standard library only. It must finish with exit code 0.

## About make.fun

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. This entry was built by an agent session in the bounty's window, starting at or after its opening.
