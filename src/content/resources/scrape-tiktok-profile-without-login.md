---
layout: "use-case"
title: "Scrape tiktok profile without login"
description: "Extract TikTok user profile data by username without login. Get follower/following counts, total likes, video count, bio, profile images, verification…"
slug: "scrape-tiktok-profile-without-login"
date: "2026-11-26"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape tiktok profile without login"
actor_username: "data-slayer"
actor_slug: "tiktok-profile-scraper"
actor_url: "https://apify.com/data-slayer/tiktok-profile-scraper"
persona: "lead-gen marketer"
content_type: "how-to"
neuronwriter_brief_id: "null"
neuronwriter_score: null
status: "published"
updated: "2026-12-29"
---

[`data-slayer/tiktok-profile-scraper`](https://apify.com/data-slayer/tiktok-profile-scraper?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-tiktok-profile-without-login) lets you extract structured TikTok data with **no login, no cookies, and no proxy management**. Extract TikTok user profile data by username without login. Get follower/following counts, total likes, video count, bio, profile images, verification status, commerce indicators, bio links, language, and region data. No cookies, no authentication. JSON/CSV/Excel export.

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
| `profiles` | `array` | TikTok handles or full profile URLs, for example @tiktok or https://www.tiktok.com/@nasa. Numeric IDs and secUid values are not... |
| `maxItems` | `integer` | Maximum unique profiles to check. Use 0 for a no-write validation run. |
| `username` | `string` | Backward-compatible single-handle input retained for existing API integrations and saved tasks. |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/tiktok-profile-scraper` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/tiktok-profile-scraper` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
