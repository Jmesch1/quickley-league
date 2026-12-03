# Quickley League

The public recap page for my fantasy basketball league. It's live at **https://quickley-league.vercel.app**.

The page covers:
- **Highlights:** real NBA clips of the plays that swung each fantasy matchup, with the fantasy points each one was worth. There's a top-5 countdown, a block for each matchup, and a full-screen reels player.
- **Power rankings:** from a season simulation, with playoff odds and each team's strengths and weaknesses.
- **Standings, this week's matchups with win odds, and every roster.**

The page keeps itself up to date: it re-checks for new data every 2 minutes, and new data goes up throughout NBA game nights.

## How it works

```
my Mac (private hub)                         this repo (public)
────────────────────                         ──────────────────
refresh: ESPN fantasy + play-by-play         index.html  (static, no framework)
        │                                          ▲
        ▼                                          │ fetches data/*.json
allowlist extract ──► secret scan ──► change hash ──► vercel deploy --prod
(only fields the page shows)   (fails closed)   (≤ every 15 min in games)
```

- **Private by design.** The hub that feeds this page is a separate private project, with my own scouting tools. The publisher builds every public file one allowlisted field at a time. A scanner blocks the deploy if anything that looks like a credential or private analysis turns up.
- **No data in git.** `data/` is git-ignored but uploaded with each deploy. `.vercelignore` is an allowlist, so the page and its three data files are the only things uploaded.
- **No re-hosted media.** Clips and headshots load straight from ESPN's CDN.
- **Search engines are kept out** with `noindex` in both a meta tag and a response header, and the data is served `no-store`.
- **Fits Vercel's free Hobby plan.** On game nights it deploys at most every 15 minutes, and only when something visible changed: roughly 20–30 small deploys (about 150 KB each) a day.

## Stack

Vanilla HTML/CSS/JS · Vercel (static) · Node.js publisher with Playwright on the private side · `node --test`

---

Unofficial fan site. Not affiliated with ESPN or the NBA.
