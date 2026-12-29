---
layout: "use-case"
title: "Scrape X (Twitter) list members without login"
description: "Extract member profiles from any public Twitter/X list without login. Get usernames, bios, follower/following counts, verification status, locations…"
slug: "scrape-twitter-list-members-without-login"
date: "2026-12-05"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape twitter list members without login"
actor_username: "data-slayer"
actor_slug: "twitter-list-members"
actor_url: "https://apify.com/data-slayer/twitter-list-members"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "493989eda1d56550"
neuronwriter_score: 88
status: "published"
updated: "2026-12-29"
---

[`data-slayer/twitter-list-members`](https://apify.com/data-slayer/twitter-list-members?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-list-members-without-login) lets you extract structured X (Twitter) data with **no login, no cookies, and no proxy management**. Extract member profiles from any public Twitter/X list without login. Get usernames, bios, follower/following counts, verification status, locations, websites, and business account info. Build lead lists from curated Twitter lists. No cookies, no API key. JSON/CSV/Excel.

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
| `listId` *(required)* | `string` | A numeric List ID or full URL such as https://x.com/i/lists/1177128103228989440. Legacy numeric listId inputs remain supported. |
| `maxItems` | `integer` | Hard cap on unique member rows saved to the Dataset. Pagination also stops when Maximum pages is reached. |
| `maxPages` | `integer` | Legacy-compatible page cap. The default remains 1. Increase it only when you want the Actor to request more pages, subject to M... |

## Real output fields (16 documented)

| Field | Type | Description |
|---|---|---|
| `user_id` | `string / integer` | Stable X/Twitter user identifier when available. |
| `screen_name` | `string` | Username |
| `name` | `string` | Display name |
| `description` | `string` | Bio |
| `profile_image` | `string` | Profile image |
| `statuses_count` | `integer / number / string` | Post count |
| `followers_count` | `integer / number / string` | Followers |
| `friends_count` | `integer / number / string` | Following |
| `media_count` | `integer / number / string` | Media posts |
| `created_at` | `string` | Account created |

*Showing 10 of 16 fields. Inspect the full schema and live sample record on [`/scrapers/twitter-list-members/`](/scrapers/twitter-list-members/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/twitter-list-members` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/twitter-list-members` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
