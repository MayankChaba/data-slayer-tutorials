---
title: "How to scrape LinkedIn Profile Posts without cookies or account bans"
description: "Extract public LinkedIn posts, reposts, engagement counts, optional commenters/reactors and AI insights from any LinkedIn profile URL with zero LinkedIn login."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-linkedin-profile-posts-without-login"
actor_username: "data-slayer"
actor_slug: "linkedin-profile-posts-scraper"
actor_url: "https://apify.com/data-slayer/linkedin-profile-posts-scraper"
content_type: "how-to"
categories: linkedin
tags:
  - LinkedIn
  - B2B Sales
---

Cookie-based LinkedIn tools put your sales team's real accounts at risk of instant restriction. [`data-slayer/linkedin-profile-posts-scraper`](https://apify.com/data-slayer/linkedin-profile-posts-scraper?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-linkedin-profile-posts-without-login) extracts public posts and activity from any batch of `linkedin_urls` with **zero LinkedIn cookies**, returning 188 structured fields (`text`, `likes`, `comments`, `shares`, `is_repost`, media attachments, timestamps) plus optional add-ons (`includePostComments`, `includePostReactions`, `includeAiInsights`).

## Cost math (real Apify rates)

Billed per post returned (plus `$0.00005` actor start).

| Run size | Standard tier (`$2.00 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 posts** | `$0.20` | `$0.15` | Monitoring 25 target accounts this week |
| **1,000 posts** | `$2.00` | `$1.50` | Executive voice & outbound personalization batch |
| **10,000 posts** | `$20.00` | `$15.00` | Ongoing ABM buying-signal feed |

## Three workflows teams run daily

1. **Hyper-personalized cold outbound:** Pull the last 3 posts from each VP/Founder on your prospect list (`max_items: 3`), pass them to an LLM in n8n or Clay, and reference a real post they actually wrote in line 1 of your email.
2. **Executive thought-leadership tracking:** Monitor what competitor founders and industry voices are posting each week, filtered by `activity_type`, and alert Slack when a post crosses 100+ likes.
3. **Buying-intent engager capture:** Toggle `includePostComments: true` or `includePostReactions: true` on high-signal industry posts to see who is actively engaging with problems your product solves.

## Practical tips & gotchas

- **Pass canonical `/in/username` URLs:** Clean profile URLs inside `linkedin_urls` ensure fast resolution; keep `max_items` per profile low (5–15) for outbound personalization runs.
- **Need company page posts instead of personal profiles?** Use [`data-slayer/linkedin-company-posts-scraper`](/scrapers/linkedin-company-posts-scraper/).
- **Inspect real sample data:** See a real redacted post record and full field list on [`/scrapers/linkedin-profile-posts-scraper/`](/scrapers/linkedin-profile-posts-scraper/).
