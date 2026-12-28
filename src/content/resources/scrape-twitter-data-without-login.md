---
title: "How to search X (Twitter) Posts with advanced operators without an API key"
description: "Search public X/Twitter posts by keyword, hashtag, mention, fromUser or verifiedOnly filters — structured JSON/CSV with bounded pagination and zero X API subscription."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-twitter-data-without-login"
actor_username: "data-slayer"
actor_slug: "twitter-search"
actor_url: "https://apify.com/data-slayer/twitter-search"
content_type: "how-to"
categories: twitter
tags:
  - Twitter
  - X
---

X's Basic API costs `$200/month` and caps search volume tightly, while DIY browser scrapers break every time X rotates its GraphQL query IDs. [`data-slayer/twitter-search`](https://apify.com/data-slayer/twitter-search?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-data-without-login) searches public X posts using keywords, hashtags, advanced operators, `fromUser`, `verifiedOnly`, and `section` (`top` / `latest`) with **no X login and no API key**, returning 12 clean fields (`tweet_id`, `screen_name`, `text`, `created_at`, `favorites`, `retweets`, `replies`).

## Cost math (real Apify rates)

Billed per tweet returned (plus `$0.002` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 tweets** | `$0.25` | `$0.15` | Daily brand mention or competitor check |
| **1,000 tweets** | `$2.50` | `$1.50` | Product launch & niche conversation audit |
| **10,000 tweets** | `$25.00` | `$15.00` | Multi-topic real-time social listening |

## Three workflows teams run daily

1. **Buying-intent lead alerts:** Run scheduled searches for phrases like `"alternative to [competitor]"` or `"anyone recommend a [tool category]"` (`section: "latest"`) and send fresh tweets directly to Slack or HubSpot.
2. **Verified creator & journalist discovery:** Turn on `verifiedOnly: true` around a breaking topic to isolate high-signal commentary without bot spam.
3. **AI-agent real-time news & sentiment via MCP:** Connect `data-slayer/twitter-search` through [Apify MCP](/mcp/) so Claude or Cursor can check live X sentiment on any product, stock ticker, or announcement in seconds.

## Practical tips & gotchas

- **Use X search operators inside `query`:** Filters like `"exact phrase" -filter:retweets lang:en min_faves:10` dramatically improve signal-to-noise ratio so you only pay for real tweets.
- **Want the full reply tree of a top tweet you found?** Pass its `tweet_id` straight into [`data-slayer/twitter-comments`](/scrapers/twitter-comments/).
- **Inspect real sample data:** View a real returned tweet record on [`/scrapers/twitter-search/`](/scrapers/twitter-search/).
