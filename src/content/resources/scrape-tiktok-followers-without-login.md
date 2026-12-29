---
layout: "use-case"
title: "Scrape tiktok followers without login"
description: "Extract follower lists from any public TikTok account without login. Get usernames, nicknames, bios, avatars, follower/following counts, video counts…"
slug: "scrape-tiktok-followers-without-login"
date: "2026-12-10"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape tiktok followers without login"
actor_username: "data-slayer"
actor_slug: "tiktok-followers"
actor_url: "https://apify.com/data-slayer/tiktok-followers"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "c95b9a59f5cf3d82"
neuronwriter_score: 96
status: "published"
updated: "2026-12-29"
---

[`data-slayer/tiktok-followers`](https://apify.com/data-slayer/tiktok-followers?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-tiktok-followers-without-login) lets you extract structured TikTok data with **no login, no cookies, and no proxy management**. Extract follower lists from any public TikTok account without login. Get usernames, nicknames, bios, avatars, follower/following counts, video counts, heart counts, verification status, and privacy settings. No cookies, no authentication. JSON/CSV/Excel export.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.002` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.25` | `$0.15` |
| **1,000 results** | `$2.50` | `$1.50` |
| **10,000 results** | `$25.00` | `$15.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `secUid` | `string` | Public TikTok handle (for example @nasa), a tiktok.com profile URL, or a secure user ID (secUid). The existing secUid key and i... |
| `profile` | `string` | Optional API alias for secUid. If supplied together with secUid, both must identify the same TikTok account. |
| `profileUrl` | `string` | Optional API alias for secUid that accepts a tiktok.com profile URL. |
| `username` | `string` | Optional API alias for secUid that accepts a TikTok handle. |
| `handle` | `string` | Optional API alias for secUid that accepts a TikTok handle. |
| `maxItems` | `integer` | Maximum number of followers requested per page. The historical default and range are preserved; the total is capped at follower... |
| `maxPages` | `integer` | Maximum number of follower pages to fetch. The historical default remains one page; increase it for broader coverage. The run s... |
| `maxRunSeconds` | `integer` | Safety budget in seconds for starting new page requests. |

## Real output fields (15 documented)

| Field | Type | Description |
|---|---|---|
| `id` | `string / number` | Follower ID |
| `secUid` | `string` | Secure user ID |
| `uniqueId` | `string` | Username |
| `nickname` | `string` | Display name |
| `signature` | `string` | Biography |
| `verified` | `boolean / string` | Verified |
| `privateAccount` | `boolean / string` | Private account |
| `region` | `string` | Region |
| `avatarThumb` | `object / string` | Avatar thumbnail |
| `avatarMedium` | `object / string` | Avatar medium |

*Showing 10 of 15 fields. Inspect the full schema and live sample record on [`/scrapers/tiktok-followers/`](/scrapers/tiktok-followers/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/tiktok-followers` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/tiktok-followers` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
