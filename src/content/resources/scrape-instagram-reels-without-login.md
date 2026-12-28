---
title: "How to search Instagram Reels & discover niche trends without login"
description: "Search public Instagram Reels by keyword to uncover viral videos, play counts, audio tracks, creator profiles and optional video transcripts — pay per result, no cookies."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-reels-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-search-reels"
actor_url: "https://apify.com/data-slayer/instagram-search-reels"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
  - Reels
---

Finding winning creative angles on Instagram usually means scrolling the search tab for an hour. [`data-slayer/instagram-search-reels`](https://apify.com/data-slayer/instagram-search-reels?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-reels-without-login) turns any keyword `query` into a ranked dataset of public Reels — complete with `ig_play_count`, `like_count`, `comment_count`, `share_count`, captions, permalinks, optional creator profile enrichment (`includeCreatorProfile`), and optional spoken transcripts (`includeTranscript`).

## Cost math (real Apify rates)

Billed per Reel returned (plus `$0.002` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 Reels** | `$0.25` | `$0.15` | Weekly creative swipe file for 1 niche |
| **1,000 Reels** | `$2.50` | `$1.50` | Multi-keyword trend & UGC discovery |
| **10,000 Reels** | `$25.00` | `$15.00` | Cross-category viral trend intelligence |

## Three workflows teams run daily

1. **Paid social creative research:** Search buyer-intent keywords (e.g. `"acne serum"`, `"standing desk setup"`), sort by `share_count` and `ig_play_count`, and turn on `includeTranscript: true` to extract the exact spoken script of the top 20 Reels.
2. **Micro-creator sourcing:** Enable `includeCreatorProfile: true` to discover creators already posting high-performing Reels in your niche without relying on stale influencer databases.
3. **MCP trend agent:** Connect `data-slayer/instagram-search-reels` via [Apify MCP](/mcp/) with `compactOutput: true` and ask Claude: *"Search Instagram Reels for 'ai productivity tools' (maxResults: 20, compactOutput: true) and group the top hooks by format."*

## Practical tips & gotchas

- **Use `maxResults` and `maxPages` together:** Keep exploratory queries bounded (`maxResults: 30`) so you can inspect keyword relevance before scaling up.
- **Pair with Profile Reels:** Once a keyword search surfaces standout creators, pass their usernames to [`data-slayer/instagram-profile-reels`](/scrapers/instagram-profile-reels/) to check their consistency.
- **Inspect real sample data:** View a real redacted sample record on [`/scrapers/instagram-search-reels/`](/scrapers/instagram-search-reels/).
