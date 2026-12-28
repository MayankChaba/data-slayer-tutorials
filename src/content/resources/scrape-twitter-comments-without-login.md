---
title: "How to scrape X (Twitter) Replies & Comments without an X API key"
description: "Extract tweet replies and conversation threads from any public X post by tweet ID — comment text, author handles, likes, timestamps and thread context — no login required."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-twitter-comments-without-login"
actor_username: "data-slayer"
actor_slug: "twitter-comments"
actor_url: "https://apify.com/data-slayer/twitter-comments"
content_type: "how-to"
categories: twitter
tags:
  - Twitter
  - X
---

The best customer objections, product requests, and buying signals on X live in the replies — not the original tweet. [`data-slayer/twitter-comments`](https://apify.com/data-slayer/twitter-comments?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-comments-without-login) pulls replies from one `tweetId` or a batch of `tweetIds` with **no X login, no cookies, and no `$200/mo` X API tier**, returning 18 clean fields including `text`, `display_text`, `created_at`, `lang`, `conversation_id`, and author details.

## Cost math (real Apify rates)

Billed per reply returned (plus `$0.002` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 replies** | `$0.25` | `$0.15` | Auditing feedback on 1 launch tweet |
| **1,000 replies** | `$2.50` | `$1.50` | Sentiment analysis across a viral thread |
| **10,000 replies** | `$25.00` | `$15.00` | Brand & competitor reply monitoring |

## Three workflows teams run daily

1. **Competitor launch & outage sentiment:** Pass the `tweetIds` of a competitor's pricing announcement or downtime post to extract every customer complaint and feature request into a spreadsheet or LLM summary.
2. **Giveaway & lead-magnet responder export:** Export everyone who replied to a *"Comment 'GUIDE' and I'll send it"* post as clean CSV rows with handles and timestamps.
3. **AI-agent thread analysis via MCP:** Connect `data-slayer/twitter-comments` via [Apify MCP](/mcp/) and ask Claude to cluster the top 5 objections from a 300-reply launch thread.

## Practical tips & gotchas

- **Pass numeric tweet IDs:** Extract the numeric ID at the end of `https://x.com/user/status/<tweetId>` and pass multiple IDs in `tweetIds` to batch several threads in one run.
- **Set `maxItems` on viral tweets:** Viral posts can carry 10,000+ low-signal replies; setting `maxItems: 200` keeps cost under `$0.50` while capturing the highest-ranked discussion.
- **Inspect real sample data:** View a real returned reply record on [`/scrapers/twitter-comments/`](/scrapers/twitter-comments/).
