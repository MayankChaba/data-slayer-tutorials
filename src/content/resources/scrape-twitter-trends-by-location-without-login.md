---
layout: "use-case"
title: "Scrape X (Twitter) trends by location without login"
description: "Extract trending topics from Twitter/X by country without login. Get trend names, post volumes, category context (Sports, Entertainment, Politics), and…"
slug: "scrape-twitter-trends-by-location-without-login"
date: "2026-11-04"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape twitter trends by location without login"
actor_username: "data-slayer"
actor_slug: "twitter-trends-by-location"
actor_url: "https://apify.com/data-slayer/twitter-trends-by-location"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "45be23ade84208a2"
neuronwriter_score: 84
status: "published"
updated: "2026-12-29"
---

[`data-slayer/twitter-trends-by-location`](https://apify.com/data-slayer/twitter-trends-by-location?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-trends-by-location-without-login) lets you extract structured X (Twitter) data with **no login, no cookies, and no proxy management**. Extract trending topics from Twitter/X by country without login. Get trend names, post volumes, category context (Sports, Entertainment, Politics), and promotional tags. Monitor global or regional conversations in real-time. No cookies, no API key. JSON/CSV/Excel export.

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
| `country` | `string` | Legacy-compatible single-location input. Pick one of the documented locations. If neither country nor locations is supplied, Un... |
| `locations` | `array` | Optional batch of 1 to 10 location names. Use either this field or country. Locations without a current snapshot are reported i... |
| `maxTrendsPerLocation` | `integer` | Hard row and cost cap for each requested location. This is not pagination; the actor takes one current snapshot per location. |

## Real output fields (3 documented)

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Trend |
| `description` | `string` | Description |
| `context` | `string` | Context |

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/twitter-trends-by-location` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/twitter-trends-by-location` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
