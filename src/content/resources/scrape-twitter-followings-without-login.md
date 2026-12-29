---
layout: "use-case"
title: "Scrape X (Twitter) followings without login"
description: "Export a bounded, deduplicated list of accounts followed by a public Twitter/X profile. Accept usernames, profile URLs, and numeric user IDs; download…"
slug: "scrape-twitter-followings-without-login"
date: "2026-11-12"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape twitter followings without login"
actor_username: "data-slayer"
actor_slug: "twitter-followings"
actor_url: "https://apify.com/data-slayer/twitter-followings"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "decf6673584d325e"
neuronwriter_score: 81
status: "published"
updated: "2026-12-29"
---

[`data-slayer/twitter-followings`](https://apify.com/data-slayer/twitter-followings?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-followings-without-login) lets you extract structured X (Twitter) data with **no login, no cookies, and no proxy management**. Export a bounded, deduplicated list of accounts followed by a public Twitter/X profile. Accept usernames, profile URLs, and numeric user IDs; download profile records as JSON, CSV, or Excel.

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
| `userId` *(required)* | `string` | Public Twitter/X username, profile URL, or numeric user ID. Existing userId integrations remain supported. |
| `maxItems` | `integer` | Hard cap on unique following profiles written to the Dataset. |
| `maxPages` | `integer` | Legacy-compatible page cap. The historical default remains one page. Increase it for broader coverage; the run stops at the fir... |
| `maxRunSeconds` | `integer` | Safety budget in seconds for starting new page requests. |

## Real output fields (14 documented)

| Field | Type | Description |
|---|---|---|
| `user_id` | `string` | User ID |
| `screen_name` | `string` | Username |
| `name` | `string` | Display name |
| `description` | `string` | Biography |
| `profile_image` | `string` | Profile image |
| `statuses_count` | `integer / number / string` | Posts |
| `followers_count` | `integer / number / string` | Followers |
| `friends_count` | `integer / number / string` | Following |
| `media_count` | `integer / number / string` | Media posts |
| `created_at` | `string` | Created at |

*Showing 10 of 14 fields. Inspect the full schema and live sample record on [`/scrapers/twitter-followings/`](/scrapers/twitter-followings/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/twitter-followings` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/twitter-followings` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
