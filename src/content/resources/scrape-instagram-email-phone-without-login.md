---
layout: "use-case"
title: "Scrape Instagram email phone without login"
description: "Find publicly listed email, phone, and WhatsApp contact details from Instagram profiles and up to two linked pages. Every deduplicated contact includes…"
slug: "scrape-instagram-email-phone-without-login"
date: "2026-12-05"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape instagram email phone without login"
actor_username: "data-slayer"
actor_slug: "instagram-email-phone-scraper"
actor_url: "https://apify.com/data-slayer/instagram-email-phone-scraper"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "af972eb4d3efef41"
neuronwriter_score: 100
status: "published"
updated: "2026-12-29"
---

[`data-slayer/instagram-email-phone-scraper`](https://apify.com/data-slayer/instagram-email-phone-scraper?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-instagram-email-phone-without-login) lets you extract structured Instagram data with **no login, no cookies, and no proxy management**. Find publicly listed email, phone, and WhatsApp contact details from Instagram profiles and up to two linked pages. Every deduplicated contact includes its source URL, extraction method, verification status, and page-scan outcome.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.002` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$5.00 / 1K`) | Volume tier (`$3.20 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.50` | `$0.32` |
| **1,000 results** | `$5.00` | `$3.20` |
| **10,000 results** | `$50.00` | `$32.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `profiles` *(required)* | `array` | Add 1–50 Instagram usernames or profile URLs. The @ symbol is optional. Duplicates are processed once. |
| `scanLinkedPages` | `boolean` | Scan the profile's public bio link and at most one relevant child page for additional public email, phone, and WhatsApp details... |

## Real output fields (27 documented)

| Field | Type | Description |
|---|---|---|
| `profileInput` | `string` | Submitted profile |
| `username` | `string` | Username |
| `profileUrl` | `string` | Instagram profile |
| `displayName` | `string` | Display name |
| `biography` | `string` | Biography |
| `isPrivate` | `boolean` | Private profile |
| `isVerified` | `boolean` | Instagram verified |
| `externalUrl` | `string` | Public bio destination |
| `status` | `string` | Report status |
| `outcome` | `string` | Outcome |

*Showing 10 of 27 fields. Inspect the full schema and live sample record on [`/scrapers/instagram-email-phone-scraper/`](/scrapers/instagram-email-phone-scraper/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/instagram-email-phone-scraper` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/instagram-email-phone-scraper` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
