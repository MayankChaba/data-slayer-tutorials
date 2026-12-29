---
layout: "use-case"
title: "Scrape X (Twitter) followers without login"
description: "Extract follower lists from any public Twitter/X account without login. Get usernames, bios, follower/following counts, verification status, profile…"
slug: "scrape-twitter-followers-without-login"
date: "2026-11-19"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape twitter followers without login"
actor_username: "data-slayer"
actor_slug: "twitter-followers"
actor_url: "https://apify.com/data-slayer/twitter-followers"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "null"
neuronwriter_score: null
status: "published"
updated: "2026-12-29"
---

[`data-slayer/twitter-followers`](https://apify.com/data-slayer/twitter-followers?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-followers-without-login) lets you extract structured X (Twitter) data with **no login, no cookies, and no proxy management**. Extract follower lists from any public Twitter/X account without login. Get usernames, bios, follower/following counts, verification status, profile images, locations, websites, and account creation dates. No cookies, no API key. JSON/CSV/Excel export.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.002` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.25` | `$0.15` |
| **1,000 results** | `$2.50` | `$1.50` |
| **10,000 results** | `$25.00` | `$15.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `userId` | `string` | Public X/Twitter account. Accepts elonmusk, @elonmusk, https://x.com/elonmusk, a twitter.com profile URL, or a numeric user ID. |
| `maxItems` | `integer` | Exact maximum number of unique follower rows to save. Use 0 for no item cap; maxPages and the run time budget still apply. |
| `maxPages` | `integer` | Legacy-compatible page cap. The default remains 1. A run that stops with another cursor is reported as bounded/partial in RUN_S... |

## Real output fields (17 documented)

| Field | Type | Description |
|---|---|---|
| `user_id` | `string / integer` | User ID |
| `screen_name` | `string` | Username |
| `name` | `string` | Display name |
| `description` | `string` | Biography |
| `profile_image` | `string` | Profile image |
| `followers_count` | `integer / number / string` | Followers |
| `friends_count` | `integer / number / string` | Following |
| `statuses_count` | `integer / number / string` | Posts |
| `media_count` | `integer / number / string` | Media posts |
| `created_at` | `string` | Account created at |

*Showing 10 of 17 fields. Inspect the full schema and live sample record on [`/scrapers/twitter-followers/`](/scrapers/twitter-followers/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/twitter-followers` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/twitter-followers` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
