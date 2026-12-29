---
layout: "use-case"
title: "Scrape Instagram followers without login"
description: "Extract followers from any Instagram profile and optionally enrich with emails, phone numbers, websites, bios, follower counts, and categories. 31 fields…"
slug: "scrape-instagram-followers-without-login"
date: "2026-11-04"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape instagram followers without login"
actor_username: "data-slayer"
actor_slug: "instagram-followers-scraper-no-login"
actor_url: "https://apify.com/data-slayer/instagram-followers-scraper---no-login"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "83ec0e6ff30cce6e"
neuronwriter_score: 95
status: "published"
updated: "2026-12-29"
---

[`data-slayer/instagram-followers-scraper---no-login`](https://apify.com/data-slayer/instagram-followers-scraper---no-login?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-followers-without-login) lets you extract structured Instagram data with **no login, no cookies, and no proxy management**. Extract followers from any Instagram profile and optionally enrich with emails, phone numbers, websites, bios, follower counts, and categories. 36 fields per result. SocialScraper alternative — pay per result. Optional MillionVerifier email verification. No login. JSON/CSV/Excel.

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
| `username` *(required)* | `string` | Instagram username, user ID, or profile URL whose followers you want |
| `mode` | `string` | Pay-per-result tiers. Basic = thin follower rows. Enriched = full public profile enrichment per follower. Verified = enriched +... |
| `maxPages` | `integer` | Pages to fetch (~50 accounts per page). Legacy default is 1 when omitted. |
| `maxItems` | `integer` | Optional cap on total follower rows. Omit for no cap (legacy). |

## Real output fields (11 documented)

| Field | Type | Description |
|---|---|---|
| `username` | `string` | Username |
| `full_name` | `string` | Full name |
| `is_verified` | `boolean` | Verified |
| `is_private` | `boolean` | Private |
| `follower_count` | `integer / string` | Followers |
| `following_count` | `integer / string` | Following |
| `media_count` | `integer / string` | Posts |
| `biography` | `string` | Bio |
| `external_url` | `string` | Website |
| `email_found` | `string` | Email found |

*Showing 10 of 11 fields. Inspect the full schema and live sample record on [`/scrapers/instagram-followers-scraper-no-login/`](/scrapers/instagram-followers-scraper-no-login/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/instagram-followers-scraper---no-login` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/instagram-followers-scraper---no-login` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
