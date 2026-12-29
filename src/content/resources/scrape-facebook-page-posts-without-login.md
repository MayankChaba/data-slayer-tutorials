---
layout: "use-case"
title: "Scrape Facebook page posts without login"
description: "Extract posts from any Facebook page without login. Get full post text, reactions by type (like, love, care, wow, sad, angry), comments, shares, author…"
slug: "scrape-facebook-page-posts-without-login"
date: "2026-11-11"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape facebook page posts without login"
actor_username: "data-slayer"
actor_slug: "facebook-page-posts"
actor_url: "https://apify.com/data-slayer/facebook-page-posts"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "3e32ac04af2cab93"
neuronwriter_score: 89
status: "published"
updated: "2026-12-29"
---

[`data-slayer/facebook-page-posts`](https://apify.com/data-slayer/facebook-page-posts?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-page-posts-without-login) lets you extract structured Facebook data with **no login, no cookies, and no proxy management**. Extract posts from any Facebook page without login. Get full post text, reactions by type (like, love, care, wow, sad, angry), comments, shares, author profiles, media attachments, and timestamps. No cookies, no authentication. Export as JSON/CSV/Excel.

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
| `pageId` *(required)* | `string` | A public Facebook Page URL such as https://www.facebook.com/OurWorldinData or a numeric Page ID. |
| `maxItems` | `integer` | Hard limit on unique post rows saved to the dataset. |
| `maxPages` | `integer` | Maximum result pages to request. The existing default of one page is preserved. |
| `cursor` | `string` | Continue from a cursor returned in a previous run summary. Leave empty for the newest visible posts. |

## Real output fields (15 documented)

| Field | Type | Description |
|---|---|---|
| `post_id` | `string / integer` | Post ID |
| `type` | `string` | Post type |
| `url` | `string` | Post URL |
| `message` | `string` | Post text |
| `timestamp` | `integer / number / string` | Published at |
| `comments_count` | `integer / number` | Comments |
| `reactions_count` | `integer / number` | Reactions |
| `reshare_count` | `integer / number` | Shares |
| `reactions` | `object / array` | Reaction breakdown |
| `author` | `object` | Author |

*Showing 10 of 15 fields. Inspect the full schema and live sample record on [`/scrapers/facebook-page-posts/`](/scrapers/facebook-page-posts/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/facebook-page-posts` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/facebook-page-posts` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
