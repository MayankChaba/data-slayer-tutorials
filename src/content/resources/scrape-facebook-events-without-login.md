---
layout: "use-case"
title: "Scrape Facebook events without login"
description: "Search and discover Facebook events by keyword without login. Get event titles, IDs, URLs, and event types. Build event databases for lead generation…"
slug: "scrape-facebook-events-without-login"
date: "2026-11-25"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape facebook events without login"
actor_username: "data-slayer"
actor_slug: "facebook-search-events"
actor_url: "https://apify.com/data-slayer/facebook-search-events"
persona: "lead-gen marketer"
content_type: "how-to"
neuronwriter_brief_id: "null"
neuronwriter_score: null
status: "published"
updated: "2026-12-29"
---

[`data-slayer/facebook-search-events`](https://apify.com/data-slayer/facebook-search-events?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-events-without-login) lets you extract structured Facebook data with **no login, no cookies, and no proxy management**. Search and discover Facebook events by keyword without login. Get event titles, IDs, URLs, and event types. Build event databases for lead generation, sponsorship prospecting, and competitive intelligence. No cookies, no authentication. JSON/CSV/Excel export.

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
| `mode` | `string` | Search by keyword, resolve one public event, or collect public events from a Facebook Page. |
| `query` | `string` | Keyword or phrase used in Search events mode. |
| `searchQuery` | `string` | Compatibility alias for query. Use either field; query wins if both are set. |
| `keyword` | `string` | Compatibility alias for query. Use either field; query wins if both are set. |
| `eventUrlOrId` | `string` | A public Facebook event URL or numeric event ID used in Event details mode. |
| `pageUrlOrId` | `string` | A public Facebook Page URL or identifier used in Page events mode. |
| `timeRange` | `string` | Choose future or past public events for Page events mode. |
| `maxItems` | `integer` | Hard cap on unique event rows added to the dataset. |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/facebook-search-events` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/facebook-search-events` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
