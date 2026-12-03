# dataslayer.dev — December batch 2 — RESULT

**Status: BLOCKED — 0 new drafts created.** The December NEURONwriter allowance
(150/month) was already fully spent by the 1 Dec batch, so no credits remain to
generate 60–70 more articles this month. Per plan Step 2 ("if fewer than 60 remain,
generate as many as credits allow and report") the number generated is **0**.
The process itself was found and is healthy; nothing else was changed.

## How the pipeline works (one paragraph)

Generation is **server-side**, not local. The private repo `MayankChaba/dataslayer-content`
runs the GitHub Actions workflow **"Generate articles (guarded)"** (`.github/workflows/generate.yml`,
daily 17:00 UTC ≈ 10:00 PT). A **spend guard** reads `content/neuronwriter/.usage.json` for the
current month and **no-ops once `used >= cap` (150)**; otherwise it checks out the hub repo
`MayankChaba/data-slayer-tutorials` (via the `HUB_DEPLOY_KEY` SSH deploy key) into `hub/`, then runs
`content/bulk_generate.py --limit 150 --workers 6 --run` — phase A fires one NEURONwriter `/new-query`
per selected target keyword (1 analysis each) and polls `/get-query` for the brief, phase B renders
each draft from the template + live actor schema, expands it to the brief's target word count/terms,
and scores it via `/import-content`. It then runs `content/sync_queue.py --hub <hub>`, which copies
every `scored` article (score ≥ gate 79) into the hub's `queue/articles/` and appends it to
`queue/queue.json`, commits as `dataslayer-generator <generator@dataslayer.dev>`, and pushes to the
hub's `main`; finally it commits the ledger + briefs back to the private repo. Selection is ledger
rows with status `queued`/empty, sorted by priority (P1→P3) then 30-day runs desc, with **no
per-actor cap** (the publisher staggers one article per actor per day). This is the exact process
that produced the 1 Dec batch.

## Step 1 — process discovery (done)

- Found via `~/Library/LaunchAgents/com.dataslayer.generate-usecase-backlog.plist.disabled` →
  local `run_bulk_generate.sh` (legacy), and `check_monthly_generation.sh` which states generation
  moved server-side to the private repo `MayankChaba/dataslayer-content`.
- Confirmed by the hub commit **`daa1dd47` "Queue 82 newly scored use-case articles"**
  (authored `dataslayer-generator`, 2026-12-01 08:00:48Z) — exactly `sync_queue.py`'s commit message
  and identity.
- The producing run is GitHub Actions run **`46598730456`** (2026-12-01, 31m43s). Its log:
  `plan: 150 targets · limit 150 · remaining allowance 150/150`,
  `brief: 150 to fetch`, `render results: {'scored': 82, 'held': 68}`,
  `added 82 to queue; queue now 89`, `usage: {'2026-10': 150, '2026-11': 150, '2026-12': 150}`.

## Step 2 — NEURONwriter credits

- **Authoritative counter** (server, `content/neuronwriter/.usage.json`):
  `{"2026-10": 150, "2026-11": 150, "2026-12": 150}` → **used 150/150, remaining 0**.
- **No API endpoint exposes the balance** (README states this; probed `get-account`, `account`,
  `get-usage`, `usage`, `monthly-usage`, `get-limits` → all HTTP 404). `list-projects` works, so the
  key is valid. The only counter is `.usage.json`.
- The **2 Dec scheduled run** (`46900712300`) logged `NEURONwriter usage 2026-12: 150/150` →
  `allowance already spent for 2026-12 — nothing to generate` (10s no-op).
- The **local** `neuronwriter/.usage.json` (stale, pre-move) has no `2026-12` key — it must NOT be
  read as authoritative.

## Step 3 — topic list (next-in-line; NOT generated)

- Selected the next **70** targets with the pipeline's own logic (server ledger `publish-queue.csv`:
  status `queued`/empty, sort by priority then 30-day runs desc).
- All 70 are **P3**, spanning **10 actors** (instagram-* / facebook-profile-*): e.g.
  `instagram-engaged-audience-exporter`, `instagram-follower-count-growth-monitor`,
  `instagram-audio-scraper`, `instagram-creator-lead-finder`, `facebook-profile-scraper`, …
- Saved to `~/HQ/plans/dataslayer-dev-dec-batch2.topics.csv` (`slug, keyword, actor, reason`).
  This is the ready list the guard-first workflow will consume automatically on **1 Jan 2027**
  (no carryover).

## Step 4 — drafts created

- **0.** Blocked by the exhausted December allowance (see Step 2). No new briefs, drafts, queue
  entries, or ledger rows were produced.

## Step 5 — validation

- `npm run build`: fails on the machine's default **Node v18.16.1** (Astro requires `>=22.12.0`);
  **PASSES** under `/Users/test/.local/node-v24.21.0-darwin-arm64` → 424 pages, 302 articles,
  `gen-redirects` OK. No content changed by this task.
- Queue health: `queue/queue.json` has **84 entries, 0 duplicate slugs**; `queue/articles/` has 89
  files (5 already-published leftovers, no collisions).
- Runway: `queue/health.json` (2026-12-02) = depth 84, 5/day, **16.8 days → ends ≈ 2026-12-19**
  (unchanged; matches the plan's "~19 Dec").
- Reference score range of the 1 Dec batch: 81 queued drafts dated 2026-12-01, scores **80–100**
  (avg 93.9); 18 below 90; **0 below the gate (79)**.

## Blockers / problems

1. **December allowance exhausted** (150/150 spent on 1 Dec; 82 scored + 68 held). No credits remain,
   so 60–70 more drafts cannot be generated this month. Next window is **2026-01-01** (no carryover).
2. **No API exposes the remaining balance** — `.usage.json` is the sole counter.
3. `npm run build` requires Node ≥ 22.12; the box's default `node` is 18.16.1 (a v24 binary exists at
   `/Users/test/.local/node-v24.21.0-darwin-arm64`).
4. Plan Step 5 says "push to main"; **not pushed** — executor policy forbids pushing, and there were
   no generated changes to publish.
5. The **68 held** drafts (below gate 79) can be re-rendered for free via `rerender_held.py`, but the
   generator is deterministic, so re-rendering yields the same sub-gate scores — **no free path to
   more publishable drafts**.

## Recommendation

- To cover 20–31 Dec, either accept the ~19 Dec runway, or (owner decision) add NEURONwriter credits
  / raise the cap — the Diamond plan is fixed at 150/month. Optionally hand-edit the 68 held drafts to
  clear the gate (manual, outside this automated pipeline).

## Commits

- **Result commit: `a3e5bbbe`** — `oc: dataslayer-dev-dec-batch2 result` (adds this file).
- No generation commit was made because no content was produced (December allowance exhausted).
- No push was performed (executor policy: no push).
