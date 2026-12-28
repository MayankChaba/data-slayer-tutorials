---
title: "How to archive & scrape Instagram Stories without login"
description: "Capture active 24-hour Instagram Stories from public profiles — HD media URLs, captions, stickers, optional audio transcripts and AI insights — without an Instagram account."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-stories-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-stories-scraper"
actor_url: "https://apify.com/data-slayer/instagram-stories-scraper"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
  - Stories
---

Instagram Stories vanish after 24 hours, which makes them the hardest surface to archive for competitive monitoring, brand compliance, and influencer proof-of-posting. [`data-slayer/instagram-stories-scraper`](https://apify.com/data-slayer/instagram-stories-scraper?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-stories-without-login) captures every active Story from a batch of public `usernames` with **no login and no viewer footprint**, returning 44 structured fields plus optional speech-to-text transcripts (`includeTranscript`) and AI summaries (`includeAiInsights`).

## Cost math (real Apify rates)

Billed per Story frame returned (plus `$0.0005` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 Stories** | `$0.25` | `$0.15` | Daily snapshot of 20–30 brand accounts |
| **1,000 Stories** | `$2.50` | `$1.50` | Weekly agency campaign verification |
| **10,000 Stories** | `$25.00` | `$15.00` | Always-on competitor promo archive |

## Three workflows teams run daily

1. **Influencer campaign proof-of-delivery:** Schedule the actor every 12 hours in Apify (or n8n) for your active creator roster to archive Story frames, link stickers, mentions, and paid-partnership flags before they expire.
2. **Competitor offer & launch tracking:** Brands test flash sales and discount codes in Stories first. Combine `usernames` with `includeTranscript: true` to turn spoken promo codes into searchable text inside Airtable or Slack.
3. **AI-agent daily briefing via MCP:** Wire `data-slayer/instagram-stories-scraper` into Claude or Cursor via [Apify MCP](/mcp/) with `compactOutput: true` to summarize what 15 competitors posted in Stories over the last 24 hours.

## Practical tips & gotchas

- **Schedule every 12–18 hours:** Because Instagram expires Stories at 24 hours, running twice a day guarantees zero missed frames.
- **Download media quickly if archiving long-term:** Instagram CDN URLs (`media_url`) carry signed expiration tokens, so mirror files to S3/R2 or Google Drive inside your n8n/Make workflow if you need permanent media storage.
- **Inspect real sample data:** View an actual output record and all 44 fields on [`/scrapers/instagram-stories-scraper/`](/scrapers/instagram-stories-scraper/).
