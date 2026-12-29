---
layout: "use-case"
title: "Scrape Facebook group posts without login"
description: "Extract posts from any public Facebook group without login. Get full post text, reactions by type, comments, shares, author profiles, media attachments…"
slug: "scrape-facebook-group-posts-without-login"
date: "2026-11-18"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape facebook group posts without login"
actor_username: "data-slayer"
actor_slug: "facebook-group-posts"
actor_url: "https://apify.com/data-slayer/facebook-group-posts"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "null"
neuronwriter_score: null
status: "published"
updated: "2026-12-29"
---

[`data-slayer/facebook-group-posts`](https://apify.com/data-slayer/facebook-group-posts?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-group-posts-without-login) lets you extract structured Facebook data with **no login, no cookies, and no proxy management**. Extract posts from any public Facebook group without login. Get full post text, reactions by type, comments, shares, author profiles, media attachments, and timestamps. No cookies, no authentication. Export as JSON/CSV/Excel.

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
| `groupUrlOrId` | `string` | A public facebook.com/groups/<numeric-id>/ URL or the numeric group ID. Private, hidden, login-only, and vanity-only group path... |
| `maxItems` | `integer` | Hard limit on unique post records saved to the default dataset. |
| `maxPages` | `integer` | Maximum public feed pages requested. The run also stops at the post limit, feed end, repeated cursor, or safety time limit. |
| `groupId` | `string` | Backward-compatible input for existing API integrations. New tasks should use Public Facebook group URL or ID. If both are supp... |

## Real output fields (15 documented)

| Field | Type | Description |
|---|---|---|
| `post_id` | `string` | Post ID |
| `type` | `string` | Record type |
| `url` | `string` | Post URL |
| `message` | `string` | Post text |
| `message_rich` | `string` | Rich post text |
| `timestamp` | `integer / number / string` | Published at |
| `comments_count` | `integer / number / string` | Comments |
| `reactions_count` | `integer / number / string` | Reactions |
| `reshare_count` | `integer / number / string` | Shares |
| `reactions` | `object` | Reactions by type |

*Showing 10 of 15 fields. Inspect the full schema and live sample record on [`/scrapers/facebook-group-posts/`](/scrapers/facebook-group-posts/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/facebook-group-posts` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/facebook-group-posts` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
