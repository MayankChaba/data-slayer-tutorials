---
title: "How to search Instagram Users by keyword & build lead lists without login"
description: "Search public Instagram accounts by niche keyword — usernames, bios, follower counts, verification status and optional enriched/verified contact data — without login."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-users-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-search-users"
actor_url: "https://apify.com/data-slayer/instagram-search-users"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
  - Lead Gen
---

Building an outreach list of Instagram creators, coaches, clinics, or D2C brands usually requires scrolling search results by hand. [`data-slayer/instagram-search-users`](https://apify.com/data-slayer/instagram-search-users?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-users-without-login) takes any keyword `query` (such as `"pilates studio"` or `"shopify agency"`) and returns matching public accounts (`username`, `full_name`, `is_verified`, `is_private`, `follower_count`, `biography`) with **no login or cookies**, plus tiered enrichment `mode` options when you need full profiles and verified emails.

## Cost math (real Apify rates)

Billed per user returned (plus `$0.0005` actor start) at base discovery rates; enriched/verified modes charge per enriched profile.

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 users** | `$0.25` | `$0.15` | Targeted niche creator shortlist |
| **1,000 users** | `$2.50` | `$1.50` | Multi-keyword agency outreach list |
| **10,000 users** | `$25.00` | `$15.00` | Broad vertical prospect database |

## Three workflows teams run daily

1. **Keyword-to-CRM lead list:** Run specific phrases (`"wedding photographer austin"`, `"fractional cfo"`, `"matcha brand"`), filter out `is_private: true` accounts, and export directly to CSV or Google Sheets.
2. **Two-stage enrichment to save budget:** Run base discovery first (`$1.50–$2.50/1K`), filter by bio keywords and `follower_count`, and only send qualified handles to [`data-slayer/instagram-email-phone-scraper`](/scrapers/instagram-email-phone-scraper/) or [`data-slayer/instagram-user-info-scraper-cookieless`](/scrapers/instagram-user-info-scraper-cookieless/).
3. **AI-agent sourcing via MCP:** Connect `data-slayer/instagram-search-users` via [Apify MCP](/mcp/) so Claude can discover niche accounts and rank the top 20 candidates automatically.

## Practical tips & gotchas

- **Run narrow niche + geo variations:** Instagram caps results per single keyword query, so splitting `"fitness coach"` into `"fitness coach miami"`, `"fitness coach london"`, and `"online nutrition coach"` yields 5–10x more unique leads.
- **Inspect real sample data:** View a real redacted user record on [`/scrapers/instagram-search-users/`](/scrapers/instagram-search-users/).
