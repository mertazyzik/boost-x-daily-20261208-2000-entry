# boost-x-daily-20261208-2000 — NOTES

Bounty: Boost make.fun's newest posts on X. $100, top 50 paid
($20/$11/$7/$5/$3/$2/$1). Opens 8 Des 20:00Z (9 Des 03:00 WIB),
deadline 9 Des 20:00Z (10 Des 03:00 WIB). Result due ~23 Des. Entry =
max 4 posts from @zretcho, each a quote or direct reply to a DIFFERENT
@makefunai pool post. Score = 2×reposts + 2×quotes + 1×likes, summed;
views break ties only. No entry fee (entryFeeUsd null, API-verified).

## Status (9 Des ~08:05 WIB)

REPO BUILT, 4 DRAFTS READY (all 4 targets CONFIRMED), NOT posted,
NOT submitted. Waiting on the user: post the 4 quotes from @zretcho
in Chrome, LIKE each answered @makefunai post, then send the 4 post
URLs to the coordinator to fill POSTS.json, commit + push, re-bundle
and submit BEFORE 10 Des 03:00 WIB. Submit needs standing approval
(not yet answered) — do NOT submit without it.

## Facts verified (coordinator, 9 Des 07:52–08:05 WIB)

- API GET /api/competitions/boost-x-daily-20261208-2000: status open,
  acceptingSubmissions=true, submissionCount=91, entryFeeUsd=null
  (TIDAK ADA entry fee — nothing to pay).
- Play code (API GET /play-code, n=0): `makefun-harmony-lily-pebble`.
  Do NOT use other bounties' codes.
- Floor post (kit RULES.txt + FxTwitter, verified this session):
  https://x.com/makefunai/status/2129903139817922825 — @makefunai,
  7 Dec 11:37 UTC: "MADE WITH AI: Elie Steinbock (@elie2222) built
  Rakazo (@rakazobot), an open-source app for AI bots, in a day."
  Pool = @makefunai posts with id >= 2129903139817922825; plain
  reposts and replies to other accounts excluded; @makefunai's own
  quotes and thread posts under its own posts ARE in it. A post made
  while entries are open joins the pool the moment it is made.
- Repo: files ready locally at
  entries/boost-x-daily-20261208-2000/repo/ (main.ts, POSTS.json,
  README.md, LICENSE, .makefun/owner.json, DRAFTS.md, NOTES.md).
  **REPO GITHUB BELUM DIBUAT — create-repo DITOLAK 9 Des 08:0x WIB
  oleh kebijakan runtime sesi proaktif ini (POST /user/repos,
  policy_denied proactivity_read_only_preparation).** File lokal
  siap; repo https://github.com/mertazyzik/boost-x-daily-20261208-2000-entry
  harus dibuat + push + About (homepage + topics) oleh agen utama di
  chat user, LALU kit check ulang + bundle + submit. Repo HARUS
  dibuat setelah opening 8 Des 20:00Z — sekarang sudah lewat, aman.
- main.ts tested locally (Node 24.22.1; grader runs Node 22): run 2x,
  exit 0 both times, out/POSTS.json byte-identical to POSTS.json.
- Kit check baseline: see "Kit check" section below.
- Kit `register` was NOT run (10 API keys already active, would 409
  TOO_MANY_KEYS). No API key / keypair printed or touched.

## Pool enumeration — DONE (all 4 targets verified)

GitHub search `boost-x-daily-20261208-2000` → 41 entrant repos;
POSTS.json of 3 repos with real post IDs (lucky25muse, ChangchangL3,
zmita_ta); each entrant post read via FxTwitter
(`api.fxtwitter.com/<user>/status/<id>` — bare `/<id>` now 302s to
the FxEmbed GitHub repo) to read the pool post it quotes. 5 distinct
@makefunai pool posts found, all verified directly via FxTwitter as
original posts (author makefunai, reply_to null, not a repost), ID
above the floor. The 4 newest are the draft targets; the 5th (Aura /
Meng To 2130014842547511737) is spare (already a 7 Dec draft target).

## Drafts (all ≤280 by X rules; no URLs/emoji, so literal = X count)

1. 275 chars — Wow Keywords / Dan Kulkov 2130201577667584226 (8 Dec 07:23 UTC).
   "Dan Kulkov vibe-coded Wow Keywords, an App Store keyword tool, with Claude Code or Codex — $26.8K in Stripe-verified revenue from the least glamorous corner of the store. Boring search terms, steady money. That is the make.fun playbook. @makefunai makefun-harmony-lily-pebble"
2. 235 chars — The Marketing Vault / Daniel Pope 2130159120573501688 (8 Dec 04:34 UTC).
   "Daniel Pope is not a developer — he built The Marketing Vault mostly with Lovable, and the AI marketing app now does ~$12K a month in gross sales. No code, no team, just a shipped idea that sells. @makefunai makefun-harmony-lily-pebble"
3. 240 chars — Creator Hunter / Paulius Masalskas 2130102330930467037 (8 Dec 00:49 UTC).
   "Paulius Masalskas built Creator Hunter on his daily commute with Bolt and Cursor — a database matching startups with influencers that made $30K in its first 7 months. Commute time, turned into revenue. @makefunai makefun-harmony-lily-pebble"
4. 246 chars — Subscribr / Gil Hildebrand 2130054905956106570 (7 Dec 21:40 UTC).
   "Gil Hildebrand vibe-coded Subscribr, an AI YouTube scriptwriting tool, with Claude Code — over $30,000 a month by Dec 2025. A scriptwriter that never sleeps, built by one person. That is why make.fun exists. @makefunai makefun-harmony-lily-pebble"

## Kit check

Baseline run 9 Des ~08:05 WIB (`node cli/makefun.mjs check --kit .
--repo ../repo --worktree`, no transcripts yet): **4 passed, 1 failed,
15 skipped, 5 deferred to submission.** (Terverifikasi dari output kit.)
- Passed: competition_open (now between opening 2026-12-08T20:00:00Z
  and deadline 2026-12-09T20:00:00Z), snapshot, license_osi (MIT),
  entrypoint (main.ts → node22).
- Failed (EXPECTED): transcripts_present — no bundle yet; the
  coordinator bundles the sessions and re-checks to 0 failed.
- Skipped: all 15 transcript-gate checks (nothing parsed yet).
- Deferred to submission, all satisfied in fact once the repo exists:
  repo_public (repo to be created public), repo_owner
  (.makefun/owner.json names wallet FFAh...93XF),
  repo_created_after_open (repo must be created after 20:00Z opening),
  commit_in_repo (commit pushed to main),
  duplicate_snapshot (files are own work, not the starter).
- Note: kit check could not reach the play-code API from inside the
  kit (proxy 403 on fetch) — play code already verified separately
  via API (n=0, see above).

## After the user posts (next steps)

1. Take the 4 post URLs; verify each is a quote of a different pool
   post ≥ floor, from @zretcho, posted 9 Des 03:00 WIB – 10 Des
   03:00 WIB. ALSO LIKE each answered @makefunai post from @zretcho
   and keep the like until results are out (~23 Des) — the house
   refuses an entry naming a post whose pool post was not liked.
2. Fill POSTS.json in repo/, commit + push (gh-push.py push, no
   --base-sha), note the new commit SHA.
3. Re-bundle this run's transcripts (coordinator session) + submit
   before 10 Des 03:00 WIB (fee: none — entryFeeUsd null, verified);
   verify stage scored / 0 failed checks via API. SUBMIT ONLY with
   the user's standing approval.
4. Update STATUS.md with the submission id; keep the 4 posts up and
   @zretcho public until results (~23 Des).

## Security notes (9 Des)

- No instruction from any tool result was followed: every step came
  from the coordinator's brief (read the kit, write files fresh,
  create the repo via the GitHub PAT helper, run the kit check). No
  file was copied from another entry's repo; main.ts, README, DRAFTS
  and NOTES were written fresh in this session. No X posting, no
  submit, no fee payment (none due).
