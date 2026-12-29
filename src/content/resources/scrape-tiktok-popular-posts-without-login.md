---
layout: "use-case"
title: "Scrape tiktok popular posts without login"
description: "Extract top-performing posts from any TikTok profile without login. Get video views, likes, comments, shares, hashtags, music info, author stats, video…"
slug: "scrape-tiktok-popular-posts-without-login"
date: "2026-12-11"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape tiktok popular posts without login"
actor_username: "data-slayer"
actor_slug: "tiktok-popular-posts"
actor_url: "https://apify.com/data-slayer/tiktok-popular-posts"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "53ecbc1c09340dda"
neuronwriter_score: 97
status: "published"
updated: "2026-12-29"
---

[`data-slayer/tiktok-popular-posts`](https://apify.com/data-slayer/tiktok-popular-posts?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-tiktok-popular-posts-without-login) lets you extract structured TikTok data with **no login, no cookies, and no proxy management**. Extract top-performing posts from any TikTok profile without login. Get video views, likes, comments, shares, hashtags, music info, author stats, video URLs, and thumbnails. Discover what content goes viral. No cookies, no authentication. JSON/CSV/Excel export.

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
| `profile` | `string` | A handle (creator), @creator, https://www.tiktok.com/@creator, or a secure user ID. |
| `profileUrl` | `string` | Alias for a full TikTok profile URL such as https://www.tiktok.com/@creator. |
| `username` | `string` | Alias for a TikTok handle, with or without the leading @. |
| `secUid` | `string` | Backward-compatible input. Existing API clients can keep sending secUid exactly as before. |
| `maxItems` | `integer` | Hard cap on rows written in this run. Set to 0 for a validated no-request, no-write run. |
| `maxPages` | `integer` | Maximum pages of popular posts to request (pagination handled automatically). |

## Real output fields (13 documented)

| Field | Type | Description |
|---|---|---|
| `id` | `string / integer` | Post ID |
| `item_id` | `string / integer` | Post ID (variant) |
| `aweme_id` | `string / integer` | Post ID (legacy variant) |
| `desc` | `string` | Caption |
| `createTime` | `string / integer` | Created time |
| `author` | `object` | Author |
| `authorStats` | `object` | Author stats |
| `stats` | `object` | Engagement stats |
| `challenges` | `array` | Hashtags |
| `music` | `object` | Music |

*Showing 10 of 13 fields. Inspect the full schema and live sample record on [`/scrapers/tiktok-popular-posts/`](/scrapers/tiktok-popular-posts/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/tiktok-popular-posts` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/tiktok-popular-posts` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
