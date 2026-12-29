---
title: "Social Media Scraping API Pricing Index (2026–2027): Cost per 10,000 Records"
description: "Transparent cost-per-10,000-records benchmark across Instagram, LinkedIn, X (Twitter), Facebook, TikTok, Reddit, YouTube and Amazon — comparing pay-per-result Apify actors against official APIs and SaaS tools."
date: "2026-12-29"
updated: "2026-12-29"
content_type: "article"
actor_slug: "instagram-post-details"
categories: pricing
tags:
  - Pricing
  - Benchmarks
---

**Direct answer:** In 2026–2027, extracting 10,000 public social media records with cookieless pay-per-result Apify actors costs **$15 to $45** depending on platform and volume tier — compared to **$200–$5,000/month** for official API tiers (like X Basic/Pro) or **$69–$439/month** for cookie-based automation SaaS tools like PhantomBuster.

This index aggregates live, published pay-per-event rates across Data Slayer's 109 production actors on Apify (synced December 2026; full machine-readable feed at [`/pricing.md`](/pricing.md)).

## Live Cost per 10,000 Records by Platform

| Platform | Representative Actor | Standard Rate / 1K | Volume Tier / 1K | Cost for 10,000 Records | Typical Fixed Alternative |
|---|---|---:|---:|---:|---|
| **Instagram Posts & Reels** | [`instagram-post-details`](/scrapers/instagram-post-details/) | `$2.50` | `$1.50` | **`$15–$25`** | Official Graph API (own accounts only) |
| **Instagram Profiles** | [`instagram-user-info-scraper-cookieless`](/scrapers/instagram-user-info-scraper-cookieless/) | `$4.50` | `$3.00` | **`$30–$45`** | Influencer DBs (`$299–$1,000+/mo`) |
| **LinkedIn Profiles** | [`linkedin-profile-scraper`](/scrapers/linkedin-profile-scraper/) | `$4.00` | `$3.20` | **`$32–$40`** | PhantomBuster (`$69–$439/mo` + cookie risk) |
| **LinkedIn Profile Posts** | [`linkedin-profile-posts-scraper`](/scrapers/linkedin-profile-posts-scraper/) | `$2.00` | `$1.50` | **`$15–$20`** | No public official post feed API |
| **LinkedIn People Search** | [`linkedin-people-search`](/scrapers/linkedin-people-search/) | `$4.00` | `$4.00` | **`$40`** | Sales Navigator (`$99/seat/mo`) + cookie scraper |
| **X (Twitter) Search & Replies** | [`twitter-search`](/scrapers/twitter-search/) | `$2.50` | `$1.50` | **`$15–$25`** | X API Basic (`$200/mo`) / Pro (`$5,000/mo`) |
| **X (Twitter) Profiles** | [`twitter-user`](/scrapers/twitter-user/) | `$2.50` | `$1.50` | **`$15–$25`** | X API Basic (`$200/mo` strict rate limits) |
| **Facebook Keyword Posts** | [`facebook-post-search`](/scrapers/facebook-post-search/) | `$4.00` | `$2.00` | **`$20–$40`** | Locked behind Meta App Review |
| **Facebook Pages Search** | [`facebook-search-pages`](/scrapers/facebook-search-pages/) | `$7.00` | `$5.00` | **`$50–$70`** | Deprecated in public Meta Graph API |
| **Reddit Posts & Comments** | [`reddit-scraper`](/scrapers/reddit-scraper/) | Pay per result | Volume tiers | **See `/pricing.md`** | Reddit API commercial approval + strict limits |

## Why Pay-Per-Result Beats Monthly Subscriptions for Most Teams

1. **Intermittent workloads cost `$0` in quiet months:** Growth teams, agencies, and analysts rarely scrape 24/7. Paying `$200/mo` for X Basic or `$159/mo` for a browser-automation seat burns budget even when you run two campaigns a quarter.
2. **Zero proxy or headless browser overhead:** Self-hosting Playwright with residential proxies typically costs `$8–$15/GB` of bandwidth plus 1–4 GB of worker RAM per browser plus engineering hours whenever selectors break. Lightweight cookieless API actors run on 256–512 MB and bill strictly on returned rows.
3. **Token-efficient pricing for AI agents:** When an AI assistant (Claude Desktop, Cursor, or a LangGraph research agent) fetches 10 posts via [Apify MCP](/mcp/), a single tool call costs **under `$0.03`** — and `compactOutput: true` cuts LLM input token spend by 80–95%.

## Estimate Your Exact Workload

Use the interactive [Data Slayer Pricing Calculator](/pricing/) to model any of our 109 scrapers from 1,000 to 1,000,000 monthly rows, or fetch [`/pricing.md`](/pricing.md) directly if you are building an automated procurement or AI-agent router. Running 500K+ rows/month? [Request a custom volume quote](/contact/).
