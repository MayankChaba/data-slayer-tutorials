---
title: "How to scrape Instagram Profiles in bulk (with bio links & contact signals)"
description: "Enrich public Instagram usernames in bulk — followers, bio, external URLs, link-in-bio contact discovery, recent post metrics and account metadata — without login or cookies."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-instagram-user-info-without-login"
actor_username: "data-slayer"
actor_slug: "instagram-user-info-scraper-cookieless"
actor_url: "https://apify.com/data-slayer/instagram-user-info-scraper-cookieless"
content_type: "how-to"
categories: instagram
tags:
  - Instagram
  - Lead Gen
---

Whether you're enriching a list of 500 creator handles or qualifying local business accounts, [`data-slayer/instagram-user-info-scraper-cookieless`](https://apify.com/data-slayer/instagram-user-info-scraper-cookieless?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-user-info-without-login) extracts 40+ structured profile fields per username with **no Instagram login or session cookies**. Beyond followers, bios, and `bio_links`, you can optionally toggle `includeRecentPostsMetrics`, `includeLinkInBioContacts`, and `includeAiInsights`.

## Cost math (real Apify rates)

Billed per profile returned (plus `$0.0005` actor start).

| Run size | Standard tier (`$4.50 / 1K`) | Volume tier (`$3.00 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 profiles** | `$0.45` | `$0.30` | Qualifying a shortlist of campaign creators |
| **1,000 profiles** | `$4.50` | `$3.00` | Enriching an outbound lead list |
| **10,000 profiles** | `$45.00` | `$30.00` | Full niche creator / SMB database refresh |

## Three workflows teams run daily

1. **Influencer CRM enrichment:** Pass a CSV column of handles into `usernames` to refresh follower counts, verification flags, business categories, `external_url`, and public emails/phones in one run.
2. **Engagement-rate pre-filtering:** Enable `includeRecentPostsMetrics: true` (with `recentPostsWindow`) so you immediately filter out accounts with inflated follower counts and dead engagement before outreach.
3. **AI-agent prospect lookup via MCP:** Connect `data-slayer/instagram-user-info-scraper-cookieless` via [Apify MCP](/mcp/) with `compactOutput: true` to enrich prospects on demand inside Claude or Cursor.

## Practical tips & gotchas

- **Batch usernames in a single run:** Passing 100 usernames in one run avoids paying repeated actor start fees and lets `max_concurrency` process the list in parallel.
- **Link-in-bio contacts:** Many creators put their business email on a Linktree or personal site rather than their IG bio — turn on `includeLinkInBioContacts: true` when building outreach lists.
- **Inspect real sample data:** View a real redacted profile record and all 40 fields on [`/scrapers/instagram-user-info-scraper-cookieless/`](/scrapers/instagram-user-info-scraper-cookieless/).
