---
layout: "use-case"
title: "Scrape Instagram likes without login"
description: "Scrape Instagram post likers with profile enrichment and verified email finding. Usernames, full names, verification status, plus optional emails, phones…"
slug: "scrape-instagram-likes-without-login"
date: "2026-11-03"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape instagram likes without login"
actor_username: "data-slayer"
actor_slug: "instagram-likes"
actor_url: "https://apify.com/data-slayer/instagram-likes"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "e69857fab19b1534"
neuronwriter_score: 92
status: "published"
updated: "2026-12-29"
---

[`data-slayer/instagram-likes`](https://apify.com/data-slayer/instagram-likes?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-likes-without-login) lets you extract structured Instagram data with **no login, no cookies, and no proxy management**. Scrape Instagram post likers with profile enrichment & verified email finding. Usernames, full names, verification, plus optional emails, phones, websites, bios, categories & followers. Basic $2.50/1K · Enriched $12/1K · Verified $20/1K. No login. JSON/CSV/Excel or AI agents via MCP.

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
| `postCode` | `string` | Public Instagram post or Reel URL or shortcode (for example, 'https://www.instagram.com/p/DVEGQskiMcy/' or 'DVEGQskiMcy'). API... |
| `mode` | `string` | Select detail level: 'basic' returns liker handles and identity fields; 'enriched' adds full public profile data (bio, website,... |
| `maxResults` | `integer` | Maximum likers to return (API alias: maxItems). Set e.g. 10 for fast AI-agent lookups, or omit to scrape all available likers.... |

## Real output fields (12 documented)

| Field | Type | Description |
|---|---|---|
| `username` | `string` | Username |
| `full_name` | `string` | Full name |
| `is_verified` | `boolean` | Verified |
| `is_private` | `boolean` | Private |
| `liker_follower_count` | `integer / string` | Followers |
| `liker_following_count` | `integer / string` | Following |
| `liker_category` | `string` | Category |
| `liker_biography` | `string` | Bio |
| `liker_public_email` | `string` | Public email |
| `email_found` | `string` | Email found |

*Showing 10 of 12 fields. Inspect the full schema and live sample record on [`/scrapers/instagram-likes/`](/scrapers/instagram-likes/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/instagram-likes` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Add `data-slayer/instagram-likes` to [`@apify/actors-mcp-server`](/mcp/) so Claude Desktop, Cursor, or custom agents can call it directly.
