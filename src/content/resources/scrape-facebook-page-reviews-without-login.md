---
layout: "use-case"
title: "Scrape Facebook page reviews without login"
description: "Extract customer reviews from any Facebook page without login. Get review text, recommendation status, reviewer profiles, reaction counts, photos, and…"
slug: "scrape-facebook-page-reviews-without-login"
date: "2026-11-29"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape facebook page reviews without login"
actor_username: "data-slayer"
actor_slug: "facebook-page-reviews"
actor_url: "https://apify.com/data-slayer/facebook-page-reviews"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "null"
neuronwriter_score: null
status: "published"
updated: "2026-12-29"
---

[`data-slayer/facebook-page-reviews`](https://apify.com/data-slayer/facebook-page-reviews?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-page-reviews-without-login) lets you extract structured Facebook data with **no login, no cookies, and no proxy management**. Extract customer reviews from any Facebook page without login. Get review text, recommendation status, reviewer profiles, reaction counts, photos, and tags. No cookies, no authentication. Perfect for sentiment analysis and reputation monitoring. JSON/CSV/Excel export.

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
| `pageUrls` | `array` | One public Facebook Page or /reviews URL per line. Slug URLs are resolved to Page IDs before review collection. |
| `maxItems` | `integer` | Hard cap on unique review rows written across all supplied pages. |
| `maxPages` | `integer` | Backward-compatible pagination limit. The existing default remains one result page. |
| `since` | `string` | Optional ISO 8601 date or timestamp. Records with a parseable earlier source date are excluded; undated records remain included. |
| `pageId` | `string` | Backward-compatible input and demonstration default. Existing API clients can keep sending pageId. When a URL or batch field is... |
| `pageUrl` | `string` | Optional single-page URL alias. |
| `pageIds` | `array` | Optional list of numeric Facebook Page IDs. |

## Real output fields (18 documented)

| Field | Type | Description |
|---|---|---|
| `type` | `string` | Record type |
| `post_id` | `string` | Post ID |
| `id` | `string` | ID |
| `story_id` | `string` | Story ID |
| `recommend` | `boolean / string` | Recommendation |
| `message` | `string` | Review text |
| `author` | `object` | Reviewer |
| `rating` | `number / string` | Rating |
| `reactions_count` | `integer / number / string` | Reactions |
| `comments_count` | `integer / number / string` | Comments |

*Showing 10 of 18 fields. Inspect the full schema and live sample record on [`/scrapers/facebook-page-reviews/`](/scrapers/facebook-page-reviews/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/facebook-page-reviews` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/facebook-page-reviews` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
