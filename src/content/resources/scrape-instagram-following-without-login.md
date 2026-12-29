---
layout: "use-case"
title: "Scrape Instagram following without login"
description: "See who any Instagram account follows and optionally enrich each with emails, phones, websites, and bios. Map partnership networks, competitor…"
slug: "scrape-instagram-following-without-login"
date: "2026-11-11"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape instagram following without login"
actor_username: "data-slayer"
actor_slug: "instagram-following"
actor_url: "https://apify.com/data-slayer/instagram-following"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "dc355289918cd93c"
neuronwriter_score: 89
status: "published"
updated: "2026-12-29"
---

[`data-slayer/instagram-following`](https://apify.com/data-slayer/instagram-following?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-following-without-login) lets you extract structured Instagram data with **no login, no cookies, and no proxy management**. See who any Instagram account follows and optionally enrich each with emails, phones, websites, and bios. Map partnership networks, competitor connections, and supplier relationships. 31 fields per result. Optional email verification. No login, no cookies. JSON/CSV/Excel.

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
| `username` *(required)* | `string` | Instagram username, user ID, or profile URL whose following list you want |
| `mode` | `string` | Pay-per-result tiers. Basic = thin following rows. Enriched = /instagram/v1/info per public account in the list (no MillionVeri... |
| `maxPages` | `integer` | Pages to fetch (~50 accounts per page). Legacy default is 1 when omitted. API-only alias still accepted. |
| `maxItems` | `integer` | Optional cap on total following rows. Paid Apify plans have no per-run cap; Free Apify plan trial runs return up to 100 items i... |

## Real output fields (44 documented)

| Field | Type | Description |
|---|---|---|
| `username` | `string` | Handle of the followed account. |
| `full_name` | `string` | Display name of the followed account. |
| `id` | `string` | Stable Instagram user id of the followed account. |
| `fbid_v2` | `string` | FBID v2 |
| `is_verified` | `boolean` | Verified |
| `is_private` | `boolean` | Private account |
| `is_favorite` | `boolean` | Favorite |
| `has_anonymous_profile_picture` | `boolean` | Anonymous avatar |
| `account_badges` | `array` | Upstream account_badges list (empty for most accounts). |
| `latest_reel_media` | `integer` | Latest reel media (epoch) |

*Showing 10 of 44 fields. Inspect the full schema and live sample record on [`/scrapers/instagram-following/`](/scrapers/instagram-following/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/instagram-following` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/instagram-following` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
