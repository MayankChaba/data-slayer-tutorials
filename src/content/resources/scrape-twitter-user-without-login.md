---
title: "How to scrape X (Twitter) Profiles in bulk without an X API key"
description: "Extract public Twitter/X bios, follower/following counts, verification status, locations, account creation dates and stable numeric IDs from handles, URLs or user IDs."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-twitter-user-without-login"
actor_username: "data-slayer"
actor_slug: "twitter-user"
actor_url: "https://apify.com/data-slayer/twitter-user"
content_type: "how-to"
categories: twitter
tags:
  - Twitter
  - X
---

X's official API starts at `$200/month` for basic read access and throttles bulk profile lookups aggressively. [`data-slayer/twitter-user`](https://apify.com/data-slayer/twitter-user?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-user-without-login) accepts bulk handles, profile URLs, or numeric `userIds` in a single request and returns 16 clean profile fields (`user_id`, `username`, `display_name`, `bio`, `followers_count`, verification, location, and account age) with **no X login and no X API subscription**.

## Cost math (real Apify rates)

Billed per profile returned (plus `$0.002` actor start).

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 profiles** | `$0.25` | `$0.15` | Enriching a conference or community list |
| **1,000 profiles** | `$2.50` | `$1.50` | Qualifying B2B founders & creators on X |
| **10,000 profiles** | `$25.00` | `$15.00` | Full CRM social enrichment refresh |

## Three workflows teams run daily

1. **Flexible bulk enrichment:** Mix `@handles`, full `https://x.com/...` URLs, and numeric user IDs inside `profiles` — the actor normalizes each input and returns `requested_input` + `input_type` so joining back to your spreadsheet is effortless.
2. **Founder & investor list building:** Combine bio keyword filtering (e.g. `"building"`, `"partner @"`, `"founder"`) with `followers_count` to rank outbound prospects in minutes.
3. **AI-agent research via MCP:** Wire `data-slayer/twitter-user` into Claude Desktop or Cursor via [Apify MCP](/mcp/) to pull live bio and audience context whenever you research a person or company.

## Practical tips & gotchas

- **Store stable `user_id` values:** Users change X handles frequently, so index your database on numeric `user_id` rather than `username`.
- **Want their recent tweets too?** Pipe extracted handles straight into [`data-slayer/twitter-user-tweets`](/scrapers/twitter-user-tweets/).
- **Inspect the full schema:** Review all 16 documented fields on [`/scrapers/twitter-user/`](/scrapers/twitter-user/).
