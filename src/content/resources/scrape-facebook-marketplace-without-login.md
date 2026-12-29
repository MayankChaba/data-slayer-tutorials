---
layout: "use-case"
title: "Scrape Facebook marketplace without login"
description: "Extract detailed Facebook Marketplace listing data without login. Get title, price, condition, location (with coordinates), seller details, delivery…"
slug: "scrape-facebook-marketplace-without-login"
date: "2026-11-03"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape facebook marketplace without login"
actor_username: "data-slayer"
actor_slug: "facebook-marketplace-details"
actor_url: "https://apify.com/data-slayer/facebook-marketplace-details"
persona: "ecommerce operator"
content_type: "how-to"
neuronwriter_brief_id: "ce2a48aa58e64928"
neuronwriter_score: 88
status: "published"
updated: "2026-12-29"
---

[`data-slayer/facebook-marketplace-details`](https://apify.com/data-slayer/facebook-marketplace-details?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-marketplace-without-login) lets you extract structured Facebook data with **no login, no cookies, and no proxy management**. Extract detailed Facebook Marketplace listing data without login. Get title, price, condition, location (with coordinates), seller details, delivery options, and full vehicle specifications. No cookies, no authentication. JSON/CSV/Excel export.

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
| `listingId` *(required)* | `string` | Numeric Facebook Marketplace listing ID or a public facebook.com/marketplace/item/... URL. Find the ID in the listing URL (the... |
| `listingIds` | `array` | Optional list of extra Facebook Marketplace listing IDs or item URLs. Each available listing is saved as its own row; unavailab... |

## Real output fields (33 documented)

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Numeric Facebook Marketplace listing id (same id as in the item URL). |
| `marketplace_listing_title` | `string` | Listing title |
| `base_marketplace_listing_title` | `string` | Base title |
| `custom_title` | `string` | Seller custom title |
| `listing_price` | `object` | Structured price object: amount (string), currency (ISO code), and human-formatted amount when present. |
| `strikethrough_price` | `object` | Original / crossed-out price |
| `condition` | `string` | Condition |
| `attribute_data` | `array` | Category-specific attributes (e.g. Condition, Bicycle type, Material) as {attribute_name, value, label}. |
| `redacted_description` | `object` | Listing description object; the text lives at redacted_description.text. |
| `location_text` | `object` | Human-readable location; the text lives at location_text.text. |

*Showing 10 of 33 fields. Inspect the full schema and live sample record on [`/scrapers/facebook-marketplace-details/`](/scrapers/facebook-marketplace-details/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/facebook-marketplace-details` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/facebook-marketplace-details` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
