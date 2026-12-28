---
title: "How to scrape Instagram Profile Reels without login"
description: "Extract every Reel from any public Instagram profile — play counts, likes, comments, shares, duration, audio metadata and video URLs — with no Instagram login or cookies."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-profile-reels-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-profile-reels"
actor_url: "https://apify.com/data-slayer/instagram-profile-reels"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
  - Reels
---

Manually auditing a competitor's or creator's Reels tab breaks down after ten videos. [`data-slayer/instagram-profile-reels`](https://apify.com/data-slayer/instagram-profile-reels?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-profile-reels-without-login) pulls the full public Reels catalog for any username with **no Instagram login, no cookies, and no browser overhead** — returning `play_count`, `like_count`, `comment_count`, `share_count`, `video_duration`, captions, and direct media URLs.

## Cost math (real Apify rates)

Billed strictly per Reel returned (plus a tiny `$0.0005` actor start fee). No monthly minimum.

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 Reels** | `$0.25` | `$0.15` | Full audit of 1–2 competitor accounts |
| **1,000 Reels** | `$2.50` | `$1.50` | Benchmarking 20 creators in a niche |
| **10,000 Reels** | `$25.00` | `$15.00` | Agency-wide monthly content database |

## Three workflows teams run daily

1. **Outlier hook mining:** Pull the last 50 Reels for 10 competitors, compute `play_count / median_plays` in Google Sheets, and isolate the top 5% breakout videos to study their opening hooks and length (`video_duration`).
2. **Creator vetting before sponsorship:** Check whether a creator's views come from consistent performance or one lucky viral Reel six months ago by plotting `play_count` against `taken_at`.
3. **AI-agent creative briefs via MCP:** Connect `data-slayer/instagram-profile-reels` through [Apify MCP](/mcp/) with `compactOutput: true` (shrinks payload size by over 90%) and ask Claude or Cursor: *"Fetch the last 25 Reels from @competitor with compactOutput: true and summarize the 3 topics driving the highest share counts."*

## Practical tips & gotchas

- **Cap large accounts with `maxResults`:** Accounts with 1,000+ Reels will paginate cleanly, so pass `maxResults: 50` when you only need the last 60–90 days of uploads.
- **Public profiles only:** Private accounts cannot be read without authentication and return zero items (you are never billed for empty results).
- **Inspect real sample data:** See a live redacted output record and all 22 core fields on [`/scrapers/instagram-profile-reels/`](/scrapers/instagram-profile-reels/).
