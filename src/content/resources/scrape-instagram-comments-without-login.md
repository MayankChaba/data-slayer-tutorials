---
layout: "use-case"
title: "Scrape Instagram comments without login"
description: "Extract comments and optional replies from publicly accessible Instagram posts. Add stable parent IDs and available public commenter profile fields…"
slug: "scrape-instagram-comments-without-login"
date: "2026-10-02"
tags: ["instagram", "how-to", "social media manager"]
target_keyword: "scrape instagram comments required without login"
actor_username: "data-slayer"
actor_slug: "instagram-comments-scraper-no-login-required"
actor_url: "https://apify.com/data-slayer/instagram-comments-scraper-no-login-required"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "19491d7cab6b08b6"
neuronwriter_score: 82
status: "published"
updated: "2026-12-29"
---

[`data-slayer/instagram-comments-scraper-no-login-required`](https://apify.com/data-slayer/instagram-comments-scraper-no-login-required?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-comments-without-login) lets you extract structured Instagram data with **no login, no cookies, and no proxy management**. Extract comments and optional replies from publicly accessible Instagram posts. Add stable parent IDs and available public commenter profile fields. Export JSON, CSV, or Excel. No Instagram login required.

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
| `postCode` | `string` | Instagram post shortcode, media ID, or URL. Legacy field postCode; postUrl also accepted via API. |
| `sortBy` | `string` | Order returned by the comments API |
| `mode` | `string` | Pricing tiers (pay-per-result on Apify). Basic returns raw comments + null commenter-enrichment columns for stable CSV. Enriche... |
| `maxPages` | `integer` | Pages to fetch. Legacy default is 1 when maxItems is omitted. |
| `maxItems` | `integer` | Optional cap on total comments. Omit for no cap (legacy). |

## Real output fields (9 documented)

| Field | Type | Description |
|---|---|---|
| `text` | `string` | Comment |
| `commenter_username` | `string` | Commenter |
| `commenter_full_name` | `string` | Commenter name |
| `comment_like_count` | `integer` | Likes |
| `created_at` | `integer` | Posted |
| `child_comment_count` | `integer` | Replies |
| `commenter_follower_count` | `integer / string` | Commenter followers |
| `commenter_public_email` | `string` | Commenter email |
| `email_found` | `string` | Email found |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/instagram-comments-scraper-no-login-required` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/instagram-comments-scraper-no-login-required` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
