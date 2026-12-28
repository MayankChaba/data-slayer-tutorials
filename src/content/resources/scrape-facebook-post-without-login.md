---
title: "How to search public Facebook Posts by keyword without login"
description: "Search public Facebook posts by keyword or brand mention — post text, URLs, timestamps, author metadata, engagement counts and tagged locations — with compactOutput MCP support."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-facebook-post-without-login"
actor_username: "data-slayer"
actor_slug: "facebook-post-search"
actor_url: "https://apify.com/data-slayer/facebook-post-search"
content_type: "how-to"
categories: facebook
tags:
  - Facebook
---

Monitoring public conversations, local recommendations, or brand mentions on Facebook is nearly impossible through Meta's official APIs. [`data-slayer/facebook-post-search`](https://apify.com/data-slayer/facebook-post-search?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-post-without-login) searches public Facebook posts by any keyword `query` with **no login and no cookies**, returning 11 structured fields (`postId`, `url`, `text`, `publishedAt`, `type`, `author`, `engagement`, `taggedLocation`) plus `compactOutput: true` for AI agents.

## Cost math (real Apify rates)

Billed per post returned (plus `$0.002` actor start).

| Run size | Standard tier (`$4.00 / 1K`) | Volume tier (`$2.00 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 posts** | `$0.40` | `$0.20` | Weekly brand or local service monitoring |
| **1,000 posts** | `$4.00` | `$2.00` | Multi-keyword market & sentiment scan |
| **10,000 posts** | `$40.00` | `$20.00` | Ongoing public social listening feed |

## Three workflows teams run daily

1. **Local buying-intent & recommendation alerts:** Search phrases like `"looking for a roofer"`, `"recommend a dentist"`, or your brand name on a daily Apify schedule and route new matching posts to Slack via n8n/Make.
2. **PR & crisis monitoring:** Track breaking public posts mentioning a brand, product, or public event with `publishedAt` and `engagement` metrics.
3. **AI-agent research via MCP:** Connect `data-slayer/facebook-post-search` via [Apify MCP](/mcp/) with `compactOutput: true` to pull public Facebook discussions straight into Claude or Cursor.

## Practical tips & gotchas

- **Use exact multi-word queries:** Specific phrases return far higher-signal posts than single generic words. Cap exploratory runs with `maxItems: 50` and `maxPages: 3`.
- **Want posts from a specific Facebook Page instead of global keyword search?** Use [`data-slayer/facebook-page-posts`](/scrapers/facebook-page-posts/).
- **Inspect real sample data:** See a real returned Facebook post record on [`/scrapers/facebook-post-search/`](/scrapers/facebook-post-search/).
