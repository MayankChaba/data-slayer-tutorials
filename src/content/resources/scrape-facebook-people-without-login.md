---
layout: "use-case"
title: "Scrape Facebook people without login"
description: "Search and find Facebook profiles by keyword without login. Get profile names, URLs, Facebook IDs, verification status, and profile pictures. Build…"
slug: "scrape-facebook-people-without-login"
date: "2026-11-26"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape facebook people without login"
actor_username: "data-slayer"
actor_slug: "facebook-search-people"
actor_url: "https://apify.com/data-slayer/facebook-search-people"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "null"
neuronwriter_score: null
status: "published"
updated: "2026-12-29"
---

[`data-slayer/facebook-search-people`](https://apify.com/data-slayer/facebook-search-people?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-people-without-login) lets you extract structured Facebook data with **no login, no cookies, and no proxy management**. Search and find Facebook profiles by keyword without login. Get profile names, URLs, Facebook IDs, verification status, and profile pictures. Build prospect databases from Facebook people search results. No cookies, no authentication. JSON/CSV/Excel export.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.002` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$7.00 / 1K`) | Volume tier (`$5.00 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.70` | `$0.50` |
| **1,000 results** | `$7.00` | `$5.00` |
| **10,000 results** | `$70.00` | `$50.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `query` *(required)* | `string` | Name, role, company, specialty, location phrase, or other keyword to search. The existing key and default remain compatible. |
| `maxPages` | `integer` | Maximum search-result pages to request. The existing default remains 1. If another page exists when this cap is reached, OUTPUT... |
| `maxItems` | `integer` | Hard maximum number of unique public people rows saved to the default dataset. |

## Real output fields (6 documented)

| Field | Type | Description |
|---|---|---|
| `type` | `string` | Record type |
| `profile_id` | `string` | Facebook profile ID |
| `url` | `string` | Public profile URL |
| `name` | `string` | Public display name |
| `is_verified` | `boolean` | Visible verification signal |
| `profile_picture` | `object` | Public profile-picture metadata |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/facebook-search-people` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/facebook-search-people` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
