---
layout: "use-case"
title: "Scrape LinkedIn post reposts without login"
description: "Extract reposts and reshares from public LinkedIn post URLs, including reposter names, profile URLs when available, headlines, repost text, timestamps…"
slug: "scrape-linkedin-post-reposts-without-login"
date: "2026-12-11"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape linkedin post reposts without login"
actor_username: "data-slayer"
actor_slug: "linkedin-post-reposts"
actor_url: "https://apify.com/data-slayer/linkedin-post-reposts"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "e18faf9abb7d1785"
neuronwriter_score: 98
status: "published"
updated: "2026-12-29"
---

[`data-slayer/linkedin-post-reposts`](https://apify.com/data-slayer/linkedin-post-reposts?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-linkedin-post-reposts-without-login) lets you extract structured LinkedIn data with **no login, no cookies, and no proxy management**. Extract reposts and reshares from public LinkedIn post URLs, including reposter names, profile URLs when available, headlines, repost text, timestamps, and content-author details. Batch up to 1,000 posts and export structured JSON, CSV, or Excel—no LinkedIn cookies or login required.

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
| `max_reposts_per_post` | `integer` | Maximum number of unique reposts to save for each post. Enter 0 to fetch all available reposts, with a 100-page safety cap per... |
| `includeEngagerProfile` | `boolean` | Optional paid add-on ($4.00 to $3.20 per 1,000 reposts, charged only on success; paid Apify plans only). Enriches each reposter... |
| `includeAiInsights` | `boolean` | Optional paid add-on ($3.00 to $2.10 per 1,000 reposts, charged only on success; paid Apify plans only). Adds AI ICP summary, s... |

## Real output fields (26 documented)

| Field | Type | Description |
|---|---|---|
| `post_url` | `string` | Canonical LinkedIn post URL supplied in the input. |
| `post_id` | `string` | Numeric LinkedIn activity ID stored as a string for precision safety. |
| `post_repost_count` | `integer` | Total reposts reported for the input post when available. |
| `repost_id` | `string` | Repost activity ID derived from the available repost URL. It is null when the source omits that URL. |
| `repost_url` | `string` | Canonical LinkedIn repost activity URL when supplied by the source. |
| `repost_type` | `string` | Direct when the row itself identifies the reposter; reshare when a header identifies a later reposter in the sharing... |
| `repost_action_text` | `string` | Source action label such as “Name reposted this” for reshare-chain rows. |
| `repost_text` | `string` | Text carried by the repost record. On direct rows it is reposter commentary; on reshare rows it can be the available... |
| `reposted_at` | `string` | UTC timestamp derived from the repost activity ID when available. |
| `reposted_at_timestamp` | `integer` | Unix timestamp in milliseconds derived from the repost activity ID when available. |

*Showing 10 of 26 fields. Inspect the full schema and live sample record on [`/scrapers/linkedin-post-reposts/`](/scrapers/linkedin-post-reposts/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/linkedin-post-reposts` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Add `data-slayer/linkedin-post-reposts` to [`@apify/actors-mcp-server`](/mcp/) so Claude Desktop, Cursor, or custom agents can call it directly.
