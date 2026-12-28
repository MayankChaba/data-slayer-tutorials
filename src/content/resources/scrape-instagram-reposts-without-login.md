---
title: "How to scrape Instagram Reposts tab without login"
description: "Extract every post and Reel from any public Instagram profile's Reposts tab — original creator data, captions, hashtags, engagement metrics and media URLs — without login."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-reposts-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-reposts"
actor_url: "https://apify.com/data-slayer/instagram-reposts"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
---

Instagram's Reposts tab reveals what creators, founders, and niche communities actively endorse and share — a goldmine of taste and buying signals that standard feed scrapers completely miss. [`data-slayer/instagram-reposts`](https://apify.com/data-slayer/instagram-reposts?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-reposts-without-login) extracts every item from a public profile's Reposts tab with **no Instagram login or cookies**, returning 46 structured fields including the original creator's profile (`creator_username`, `creator_follower_count`, `creator_verified`), captions, hashtags, engagement counts, and video URLs.

## Cost math (real Apify rates)

Billed per reposted item returned (plus `$0.0005` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 reposts** | `$0.25` | `$0.15` | Auditing what 2–3 industry leaders amplify |
| **1,000 reposts** | `$2.50` | `$1.50` | Mapping creator networks & viral sources |
| **10,000 reposts** | `$25.00` | `$15.00` | Trend & meme propagation tracking |

## Three workflows teams run daily

1. **Creator taste & affinity mapping:** Pull the Reposts tab of top niche influencers to see which smaller creators, brands, and formats they genuinely share — ideal for finding rising micro-creators before agencies notice them.
2. **Competitor endorsement tracking:** Monitor which UGC clips and partner posts competitor brand accounts repost to benchmark their best-performing social proof.
3. **Viral origin attribution:** Combine `creator_username` and `creator_follower_count` to identify small accounts whose original Reels are getting reposted by much larger pages.

## Practical tips & gotchas

- **Pass `maxResults` to bound active reposters:** High-activity curation accounts repost daily; cap exploratory runs at `maxResults: 50`.
- **Want the repost count on a specific Reel URL instead?** Use [`data-slayer/instagram-post-details`](/scrapers/instagram-post-details/), which returns `repost_count` alongside 128+ post fields.
- **Inspect all 46 fields:** See the complete schema on [`/scrapers/instagram-reposts/`](/scrapers/instagram-reposts/).
