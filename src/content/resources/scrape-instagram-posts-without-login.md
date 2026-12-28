---
title: "How to scrape all Instagram Profile Posts & Reels without login"
description: "Extract every public post, carousel and Reel from any Instagram profile by username — captions, hashtags, mentions, engagement metrics, media URLs and creator details."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-posts-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-posts"
actor_url: "https://apify.com/data-slayer/instagram-posts"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
---

When you need a complete picture of an Instagram account — single photos, multi-slide carousels, and Reels together — [`data-slayer/instagram-posts`](https://apify.com/data-slayer/instagram-posts?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-posts-without-login) scrapes the entire public profile feed from a `username` with **no login or cookies**. You get full captions, parsed hashtags and mentions, carousel media URLs, engagement counts, timestamps, and embedded creator metadata.

## Cost math (real Apify rates)

Billed per post returned (plus `$0.002` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 posts** | `$0.25` | `$0.15` | Full 90-day content audit for 2 brands |
| **1,000 posts** | `$2.50` | `$1.50` | Multi-competitor quarterly content benchmark |
| **10,000 posts** | `$25.00` | `$15.00` | Category-wide creative & cadence tracking |

## Three workflows teams run daily

1. **Competitor posting cadence & format mix:** Export 100 posts per competitor to CSV and compare engagement rates across carousels vs static images vs Reels.
2. **Brand & UGC archiving:** Automatically back up your own or client Instagram feeds into Airtable, Notion, or Google Sheets via Apify's scheduled runs and n8n/Make connectors.
3. **LLM content analysis via MCP:** Enable `compactOutput: true` when calling `data-slayer/instagram-posts` through [Apify MCP](/mcp/) — raw Instagram post JSON is huge, and `compactOutput` cuts payload tokens by ~95% while keeping captions, metrics, URLs, and dates intact.

## Practical tips & gotchas

- **Always set `maxResults` or `maxPages`:** Legacy brand accounts can have 5,000+ historical posts; set `maxResults: 50` if you only care about recent quarters.
- **Need post details for specific URLs instead of a whole profile?** Use [`data-slayer/instagram-post-details`](/scrapers/instagram-post-details/) (128+ fields including `repost_count`).
- **Inspect real sample data:** See a live redacted post record on [`/scrapers/instagram-posts/`](/scrapers/instagram-posts/).
