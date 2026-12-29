---
layout: "use-case"
title: "Scrape Instagram highlights without login"
description: "Extract saved Instagram Highlights from any public profile — no login. Get highlight titles, cover images, media counts, creation dates, and profile data…"
slug: "scrape-instagram-highlights-without-login"
date: "2026-10-02"
tags: ["instagram", "how-to", "social media manager"]
target_keyword: "scrape instagram highlights without login"
actor_username: "data-slayer"
actor_slug: "instagram-highlights-scraper"
actor_url: "https://apify.com/data-slayer/instagram-highlights-scraper"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "5535d6ac7766d3dc"
neuronwriter_score: 81
status: "published"
updated: "2026-12-29"
---

[`data-slayer/instagram-highlights-scraper`](https://apify.com/data-slayer/instagram-highlights-scraper?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-highlights-without-login) lets you extract structured Instagram data with **no login, no cookies, and no proxy management**. Extract saved Instagram Highlights from any public profile — no login. Get highlight titles, cover images, media counts, creation dates, and profile data. 23 fields per highlight. Unlike Stories (24hr), Highlights persist forever. Competitive intel and content archiving. JSON/CSV/Excel.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.0005` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.25` | `$0.15` |
| **1,000 results** | `$2.50` | `$1.50` |
| **10,000 results** | `$25.00` | `$15.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `username` *(required)* | `string` | Instagram username, user ID, or profile URL |
| `maxResults` | `integer` | Maximum number of highlights to return |

## Real output fields (8 documented)

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Highlight ID |
| `title` | `string` | Title |
| `media_count` | `integer` | Items |
| `created_at` | `integer` | Created |
| `is_pinned_highlight` | `boolean` | Pinned |
| `latest_reel_media` | `integer` | Last updated |
| `reel_type` | `string` | Reel type |
| `is_archived` | `boolean` | Archived |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/instagram-highlights-scraper` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/instagram-highlights-scraper` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
