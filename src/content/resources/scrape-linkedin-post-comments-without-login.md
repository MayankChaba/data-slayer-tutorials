---
layout: "use-case"
title: "Scrape LinkedIn post comments without login"
description: "Extract root comments and available top replies from public LinkedIn post URLs, including commenter names, profile URLs, headlines, timestamps, reply…"
slug: "scrape-linkedin-post-comments-without-login"
date: "2026-12-15"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape linkedin post comments without login"
actor_username: "data-slayer"
actor_slug: "linkedin-post-comments"
actor_url: "https://apify.com/data-slayer/linkedin-post-comments"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "90071b5d30db90bd"
neuronwriter_score: 96
status: "published"
updated: "2026-12-29"
---

[`data-slayer/linkedin-post-comments`](https://apify.com/data-slayer/linkedin-post-comments?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-linkedin-post-comments-without-login) lets you extract structured LinkedIn data with **no login, no cookies, and no proxy management**. Extract root comments and available top replies from public LinkedIn post URLs, including commenter names, profile URLs, headlines, timestamps, reply totals, and reaction breakdowns. Batch up to 1,000 posts and export structured JSON, CSV, or Excel—no LinkedIn cookies or login required.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (`$0` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$2.00 / 1K`) | Volume tier (`$1.50 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.20` | `$0.15` |
| **1,000 results** | `$2.00` | `$1.50` |
| **10,000 results** | `$20.00` | `$15.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `post_urls` | `array` | Add 1–1,000 public LinkedIn post URLs. Supported formats include linkedin.com/posts/…-activity-…, linkedin.com/posts/…-ugcPost-... |
| `max_comments_per_post` | `integer` | Maximum number of root comments to save for each post. Enter 0 to fetch all available comments, with a 100-page safety cap per... |
| `includeEngagerProfile` | `boolean` | Optional paid add-on ($4.00 to $3.20 per 1,000 comments, charged only on success; paid Apify plans only). Enriches each comment... |
| `includeAiInsights` | `boolean` | Optional paid add-on ($3.00 to $2.10 per 1,000 comments, charged only on success; paid Apify plans only). Adds AI ICP summary,... |

## Real output fields (26 documented)

| Field | Type | Description |
|---|---|---|
| `post_url` | `string` | Canonical LinkedIn post URL supplied in the input. |
| `post_id` | `string` | Numeric LinkedIn activity identifier kept as a string for precision safety. |
| `post_comment_count` | `integer` | Total root-comment count reported by the source when available. |
| `comment_id` | `string` | Numeric LinkedIn comment identifier kept as a string for precision safety. |
| `comment_url` | `string` | Comment URL |
| `comment_text` | `string` | Comment text |
| `commented_at` | `string` | ISO 8601 UTC timestamp derived from commented_at_timestamp. |
| `commented_at_timestamp` | `integer` | Unix timestamp in milliseconds. |
| `is_pinned` | `boolean` | Pinned |
| `is_edited` | `boolean` | Edited |

*Showing 10 of 26 fields. Inspect the full schema and live sample record on [`/scrapers/linkedin-post-comments/`](/scrapers/linkedin-post-comments/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/linkedin-post-comments` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Add `data-slayer/linkedin-post-comments` to [`@apify/actors-mcp-server`](/mcp/) so Claude Desktop, Cursor, or custom agents can call it directly.
