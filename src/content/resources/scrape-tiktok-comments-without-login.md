---
layout: "use-case"
title: "Scrape tiktok comments without login"
description: "Extract comments from any TikTok video without login. Get comment text, like counts, reply threads, timestamps, language detection, pinned status, and…"
slug: "scrape-tiktok-comments-without-login"
date: "2026-11-25"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape tiktok comments without login"
actor_username: "data-slayer"
actor_slug: "tiktok-comments"
actor_url: "https://apify.com/data-slayer/tiktok-comments"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "null"
neuronwriter_score: null
status: "published"
updated: "2026-12-29"
---

[`data-slayer/tiktok-comments`](https://apify.com/data-slayer/tiktok-comments?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-tiktok-comments-without-login) lets you extract structured TikTok data with **no login, no cookies, and no proxy management**. Extract comments from any TikTok video without login. Get comment text, like counts, reply threads, timestamps, language detection, pinned status, and full commenter profiles (nickname, username, avatar). No cookies, no authentication. JSON/CSV/Excel export.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.002` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.00 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.25` | `$0.10` |
| **1,000 results** | `$2.50` | `$1.00` |
| **10,000 results** | `$25.00` | `$10.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `videoId` | `string` | One canonical TikTok video URL or numeric video ID. Existing integrations can keep using this key. |
| `videoIds` | `array` | Optional batch of canonical TikTok video URLs or numeric IDs. Duplicate video IDs are processed once. |
| `maxItems` | `integer` | Global cap across top-level comments and replies. Set to 0 for a validated no-request, no-write run. |
| `maxPages` | `integer` | Legacy-compatible page cap used for top-level comments and for each requested reply thread. |
| `includeReplies` | `boolean` | When enabled, include nested replies already returned with comments and fetch bounded reply pages when the target supports them. |
| `maxRepliesPerComment` | `integer` | Per-parent reply cap when Include replies is enabled. |
| `maxRequests` | `integer` | Hard run-wide request-attempt cap, including bounded retries and reply pages. |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/tiktok-comments` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/tiktok-comments` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
