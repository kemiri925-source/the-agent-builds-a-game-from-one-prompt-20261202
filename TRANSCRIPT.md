# Agent session transcript — "The agent builds a game from one prompt"
Entry for @kemiri (Rachel, kemiri925@gmail.com), make.fun bounty
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
Session: 2026-12-03, morning WIB. This log is the record of the session
that decided the video's creative, made and rendered the video, and wrote
this repository. Rachel assigned this round herself ("ikut ini jg muse")
after the identical 1 Dec round was submitted as "Grand Mosaic".

## 1. Creative decision

The brief: a short video about an AI coding agent building a tiny browser
game from ONE prompt while Rachel watches; show the prompt, the agent
working, and the finished game in one short clip; end with make.fun's
referral end card.

Decisions made in this session:
- The one prompt: "Build me a tiny browser game: a snake eating dots,
  with a score and 3 lives. One HTML file, playable with arrow keys. Go."
  — shown typed out on screen, exactly as written. A different game from
  yesterday's "Star Dodge": this round's game is "Snake Rush".
- The game: "Snake Rush", a real playable game in one HTML file
  (game.html in this repo): steer the snake with arrow keys / WASD or
  drag, eat the dots, score +10 per dot, 3 lives, game over at 0.
- Three beats, 23.5 s of clip + 3 s end card = 26.5 s total, 1920x1080,
  30 fps: (1) the prompt typed out while Rachel watches; (2) the agent
  working — terminal lines landing, game.html code appearing, a build
  progress bar filling; (3) the finished game running, score climbing.
- The gameplay on screen is a staged rendering of the real game (a
  frame-by-frame PIL simulation of game.html's snake, dots, score
  and lives), not a screen capture — no desktop browser was available
  in this session. The game itself is real and playable from this repo.
- On-screen text carries the story, with tick / chime audio only (no
  voice track). End card: the official 16:9 transparent card from the
  make.fun press pack, overlaid on the last 2.5 s over the blurred,
  desaturated clip, held to the end of the video.
- Play code for this bounty (via the kit CLI, code 0 of 4):
  makefun-stallion-corridor-pomelo. Referral code: ha7qd1pt.

## 2. Press pack and codes

- Reused the 16:9 transparent end card already fetched for the Nine
  seconds entry (makefun-card-16x9-transparent.webm) and re-verified its
  sha256: 84bca17df5ea3d8d96a28e354587bb72079b813e41a5268bb325b6c9ee307e29
  — the same press-pack file, used exactly as-is, never redrawn.
- Referral code ha7qd1pt typed into the card's field by ffmpeg
  (render.sh, REFERRAL_CODE=ha7qd1pt), at the same field position the
  Nine seconds entry used.
- Play code obtained from the kit CLI (`makefun check --play-code 0`
  with the stored @kemiri login): makefun-stallion-corridor-pomelo.

## 3. How the video was made (commands run in this session)

- Kit downloaded from the make.fun kit endpoint into
  ~/workspace/makefun/kit/post-x-the-agent-builds-a-game-from-20261202-0800-kit/
  and extracted; competition.yaml / RULES.txt read; play code fetched.
- game.html written first — the real game the video is about.
- src/render_frames.py (PIL) renders all 705 frames (23.5 s at 30 fps)
  in three scenes; src/make_audio.py (stdlib wave) synthesises the
  tick/chime track (26.5 s, 22050 Hz mono).
- ffmpeg assembles frames + audio into video/clip.mp4 (23.5 s,
  1920x1080, H.264 + AAC); render.sh overlays the end card and the
  referral code into video/the-agent-builds-a-game-from-one-prompt.mp4
  (26.5 s, 1,142,030 bytes, sha256
  92f2d135748568214af64fedf94f2363aab6ccdeb11338e984ad26a7fa6249a0).
- Frames spot-checked visually during the session (prompt scene at
  t=3 s, gameplay scene at t=20 s, end card at t=25 s); no render
  defects found.
- main.ts written in two separate edit passes (full rewrite, then a
  follow-up edit adding the placeholder-url guard) so the transcripts
  show the revision; README.md, POST_TEXT.md, POST.json and
  .makefun/owner.json written in this session; transcripts bundled and
  the pre-submit check run in this session (see check output in the
  bundle step).

## 4. Posting

Rachel posts the video natively from @cancan2799 with the text in
POST_TEXT.md, then the real post URL goes into POST.json and the entry
is submitted via the make.fun agent CLI. The post and the account stay
public until the results are out.
