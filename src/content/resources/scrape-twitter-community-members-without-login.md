---
layout: "use-case"
title: "Scrape X (Twitter) community members without login"
description: "Extract member profiles from any Twitter/X community without login. Get usernames, display names, profile images, and verification status. Build targeted…"
slug: "scrape-twitter-community-members-without-login"
date: "2026-12-16"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape twitter community members without login"
actor_username: "data-slayer"
actor_slug: "twitter-community-members"
actor_url: "https://apify.com/data-slayer/twitter-community-members"
persona: "lead-gen marketer"
content_type: "how-to"
neuronwriter_brief_id: "dbe78aca219a8ec7"
neuronwriter_score: 86
status: "published"
updated: "2026-12-29"
---

[`data-slayer/twitter-community-members`](https://apify.com/data-slayer/twitter-community-members?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-community-members-without-login) lets you extract structured X (Twitter) data with **no login, no cookies, and no proxy management**. Extract member profiles from any Twitter/X community without login. Get usernames, display names, profile images, and verification status. Build targeted prospect lists from niche communities. No cookies, no API key. JSON/CSV/Excel export.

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
| `communityId` | `string` | A numeric community ID or a URL such as https://x.com/i/communities/1506779564160258059. The legacy communityid and community_i... |
| `maxItems` | `integer` | Hard cap on unique member rows saved to the dataset. |
| `maxPages` | `integer` | Safety cap on pagination. The default remains one page for backward compatibility. |

## Real output fields (5 documented)

| Field | Type | Description |
|---|---|---|
| `user_id` | `string` | Stable numeric X account identifier when available. Stored as text to preserve precision. |
| `screen_name` | `string` | Public X handle without the @ prefix when available. |
| `profile_image` | `string` | Public profile image URL when available; hosted media URLs can change or expire. |
| `blue_verified` | `boolean` | Verification flag returned for the public account when available. |
| `name` | `string` | Public display name when available. |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/twitter-community-members` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/twitter-community-members` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
