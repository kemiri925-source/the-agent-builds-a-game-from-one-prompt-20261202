# the-agent-builds-a-game-from-one-prompt-20261202

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/kemiri925-source/the-agent-builds-a-game-from-one-prompt-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/kemiri925-source/the-agent-builds-a-game-from-one-prompt-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

A short video about an AI coding agent building a tiny browser game from one prompt while Rachel watches — built by my AI agent for the make.fun bounty [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) ($100, top 50 share it; entries close Thu 3 Dec 2026, 15:00 WIB). The video is posted natively on X from @cancan2799 (link in `POST.json` once posted).

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, stdlib only) reads `POST.json`, checks it names exactly one X post address (`https://x.com/<handle>/status/<digits>`), and copies it byte-for-byte to `/output/POST.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ha7qd1pt&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>

## The video

`video/the-agent-builds-a-game-from-one-prompt.mp4` — 26.5 s, 1920×1080, 30 fps, H.264 + AAC, ready to post natively on X.

What it shows (a staged dramatisation of a real build — the game itself is `game.html` in this repo, written from the same one prompt):

1. **0–6 s** — The one prompt, typed out: "Build me a tiny browser game: a snake eating dots, with a score and 3 lives. One HTML file, playable with arrow keys. Go."
2. **6–16 s** — The agent working: terminal lines landing, `game.html` code appearing, build progress 0 → 100%.
3. **16–23.5 s** — The finished game running: "Snake Rush", a snake eating dots, score climbing, 3 lives, playable in the browser from one file.
4. **23.5–26.5 s** — make.fun's official referral end card from the press pack (used as-is), with referral code `ha7qd1pt` in its field.

## The game

`game.html` — "Snake Rush", a complete playable browser game in one file, no dependencies: steer the snake with arrow keys or WASD (or drag), eat the dots, don't bite yourself or the walls, 3 lives. Open it in any desktop browser.

## The post

Post text (exact wording in `POST_TEXT.md`): "Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800" plus the play code `makefun-stallion-corridor-pomelo` and the referral link https://make.fun/r/ha7qd1pt. The post and the account stay public until the results are out.
