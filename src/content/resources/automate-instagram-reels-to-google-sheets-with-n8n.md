---
title: "How to Scrape Instagram Reels into Google Sheets Automatically with n8n"
description: "Copy-paste n8n workflow JSON that schedules Data Slayer's cookieless Instagram Reels scraper and appends play counts, likes, captions and URLs directly into Google Sheets."
date: "2026-12-29"
updated: "2026-12-29"
content_type: "how-to"
actor_slug: "instagram-search-reels"
categories: instagram
tags:
  - n8n
  - Instagram
---

**Direct answer:** You can automate weekly Instagram Reels research into Google Sheets in 3 minutes using n8n's standard **HTTP Request** node pointing to Apify's synchronous endpoint (`POST /v2/acts/data-slayer~instagram-search-reels/run-sync-get-dataset-items`) — no Instagram login, no proxies, and roughly **`$0.15–$0.25` per 100 Reels**.

## Workflow architecture (4 n8n nodes)

1. **Schedule Trigger** — runs weekly (e.g. Monday 08:00).
2. **HTTP Request (Apify Sync Run)** — calls `data-slayer/instagram-search-reels` with your keyword `query`, `maxResults: 30`, and `compactOutput: true`.
3. **Split Out / Set Fields** — maps `permalink`, `play_count`, `like_count`, `comment_count`, `share_count`, `caption`, and creator handle.
4. **Google Sheets (Append or Update Row)** — writes clean rows into your creative swipe-file tab, deduplicating on `code`.

## Copy-paste n8n HTTP Request configuration

Instead of polling async run IDs, call Apify's synchronous dataset endpoint directly inside an n8n **HTTP Request** node:

- **Method:** `POST`
- **URL:** `https://api.apify.com/v2/acts/data-slayer~instagram-search-reels/run-sync-get-dataset-items`
- **Authentication:** Header Auth → `Authorization: Bearer YOUR_APIFY_TOKEN`
- **JSON Body:**

```json
{
  "query": "b2b saas marketing",
  "maxResults": 30,
  "compactOutput": true
}
```

Because `run-sync-get-dataset-items` returns a flat JSON array directly, n8n automatically turns every returned Reel into an individual item you can map straight into a **Google Sheets → Append or Update Row** node (matching on column `code` so weekly runs never insert duplicate rows).

## Cost math for automated runs

| Cadence | Reels / run | Monthly Reels | Monthly Apify Cost |
|---|---:|---:|---:|
| **Weekly (1 niche)** | 30 | 120 | **`$0.18–$0.30`** |
| **Daily (1 niche)** | 25 | 750 | **`$1.13–$1.88`** |
| **Weekly (10 client niches)** | 50 each | 2,000 | **`$3.00–$5.00`** |

Want full spoken scripts inside your sheet too? Add `"includeTranscript": true` to the JSON body above, download the ready-to-import workflow JSON from the [Data Slayer n8n Templates hub](/templates/), or inspect all input fields and a real live sample record on [`/scrapers/instagram-search-reels/`](/scrapers/instagram-search-reels/).
