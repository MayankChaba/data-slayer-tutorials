---
title: "How to search Instagram Posts & Carousels by keyword without login"
description: "Batch up to 10 keyword phrases to scrape public Instagram posts, carousels and Reels with query attribution, captions, engagement counts and creator metadata."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-keyword-posts-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-keyword-posts-scraper"
actor_url: "https://apify.com/data-slayer/instagram-keyword-posts-scraper"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
---

Hashtags alone miss half of Instagram's best posts because modern creators write keyword-rich captions without stuffing 20 `#tags`. [`data-slayer/instagram-keyword-posts-scraper`](https://apify.com/data-slayer/instagram-keyword-posts-scraper?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-keyword-posts-without-login) lets you batch multiple `searchQueries` in a single cookieless run and tags every returned post, carousel, and Reel with its originating `query`, `shortCode`, `url`, `mediaType`, `caption`, `takenAt`, and `likeCount`.

## Cost math (real Apify rates)

Billed per post returned (plus `$0.002` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 posts** | `$0.25` | `$0.15` | Multi-keyword niche content scan |
| **1,000 posts** | `$2.50` | `$1.50` | Weekly brand & product mention tracking |
| **10,000 posts** | `$25.00` | `$15.00` | Category-level UGC & trend database |

## Three workflows teams run daily

1. **Brand & product mention listening:** Batch your brand name, misspellings, and top 3 competitors in `searchQueries` with `maxResultsPerQuery: 30` to catch un-tagged mentions every week.
2. **Niche carousel & educational swipe file:** Search buyer topics (`"b2b cold email"`, `"interior design tips"`) and filter on `mediaType` to study which carousel headlines earn the highest engagement.
3. **LLM content research via MCP:** Pass `compactOutput: true` when calling `data-slayer/instagram-keyword-posts-scraper` through [Apify MCP](/mcp/) so Claude or Cursor gets lean, query-attributed rows without media bloat.

## Practical tips & gotchas

- **Use `maxResultsPerQuery` for balanced batches:** Keeping `maxResultsPerQuery: 25` across 10 phrases ensures one broad term doesn't eat your entire budget.
- **Want Reels-only discovery with play counts and transcripts?** Pair this with [`data-slayer/instagram-search-reels`](/scrapers/instagram-search-reels/).
- **Inspect real sample data:** View an actual output record and all 22 fields on [`/scrapers/instagram-keyword-posts-scraper/`](/scrapers/instagram-keyword-posts-scraper/).
