---
layout: "use-case"
title: "Scrape Facebook page without login"
description: "Extract full Facebook page profiles without login. Get page name, followers, categories, contact info (phone, email, website), address, ratings, services…"
slug: "scrape-facebook-page-without-login"
date: "2026-11-12"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape facebook page without login"
actor_username: "data-slayer"
actor_slug: "facebook-page-details"
actor_url: "https://apify.com/data-slayer/facebook-page-details"
persona: "lead-gen marketer"
content_type: "how-to"
neuronwriter_brief_id: "6930bee02ff0a30b"
neuronwriter_score: 88
status: "published"
updated: "2026-12-29"
---

[`data-slayer/facebook-page-details`](https://apify.com/data-slayer/facebook-page-details?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-page-without-login) lets you extract structured Facebook data with **no login, no cookies, and no proxy management**. Extract full Facebook page profiles without login. Get page name, followers, categories, contact info (phone, email, website), address, ratings, services, price range, and verification status. No cookies, no authentication. JSON/CSV/Excel export.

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
| `pageUrls` | `array` | Add 1–100 public Facebook Page URLs or numeric Page IDs. Duplicate Pages are processed once. |
| `pageUrl` | `string` | Backward-compatible single Page URL input. Used only when pageUrls is empty or omitted. |
| `maxItems` | `integer` | Hard cap after duplicate Page inputs are removed. Unavailable Pages count toward this lookup cap but do not become paid result... |

## Real output fields (19 documented)

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Page name |
| `type` | `string` | Object type |
| `page_id` | `string / number` | Page ID |
| `url` | `string` | Page URL |
| `image` | `string / object` | Profile image |
| `cover_image` | `string / object` | Cover image |
| `followers` | `integer / number / string` | Followers |
| `categories` | `array` | Categories |
| `services` | `array` | Services |
| `phone` | `string` | Phone |

*Showing 10 of 19 fields. Inspect the full schema and live sample record on [`/scrapers/facebook-page-details/`](/scrapers/facebook-page-details/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/facebook-page-details` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/facebook-page-details` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
