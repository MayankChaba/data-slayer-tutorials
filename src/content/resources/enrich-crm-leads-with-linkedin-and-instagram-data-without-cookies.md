---
title: "How to Enrich Clay, HubSpot & Airtable Leads with Cookieless LinkedIn & Instagram Data"
description: "Wire Clay HTTP enrichment columns, Make or n8n to Data Slayer's cookieless LinkedIn and Instagram Apify actors for fresh job titles, recent posts and public contact signals at $1.50–$4.50 per 1K."
date: "2026-12-29"
updated: "2026-12-29"
content_type: "how-to"
actor_slug: "linkedin-profile-scraper"
categories: linkedin
tags:
  - Clay
  - LinkedIn
  - Lead Gen
---

**Direct answer:** In Clay, HubSpot OpsHub, Make, or n8n, add a single **HTTP API** enrichment step pointing to Apify's `run-sync-get-dataset-items` endpoint for [`data-slayer/linkedin-profile-scraper`](/scrapers/linkedin-profile-scraper/) or [`data-slayer/instagram-user-info-scraper-cookieless`](/scrapers/instagram-user-info-scraper-cookieless/). You get fresh, cookieless enrichment billed strictly per row (`$1.50–$4.50 / 1K`) instead of paying `$0.05–$0.25/credit` inside bundled enrichment platforms.

## Exact Clay HTTP API enrichment setup

1. In your Clay table, click **Add enrichment → HTTP API**.
2. Set **Method** to `POST` and **Endpoint** to:
   - LinkedIn profile enrichment: `https://api.apify.com/v2/acts/data-slayer~linkedin-profile-scraper/run-sync-get-dataset-items`
   - LinkedIn recent posts (for AI first-line personalization): `https://api.apify.com/v2/acts/data-slayer~linkedin-profile-posts-scraper/run-sync-get-dataset-items`
   - Instagram creator/SMB enrichment: `https://api.apify.com/v2/acts/data-slayer~instagram-user-info-scraper-cookieless/run-sync-get-dataset-items`
3. Add header `Authorization: Bearer YOUR_APIFY_TOKEN` and `Content-Type: application/json`.
4. Pass the dynamic Clay column token (e.g. `{{LinkedIn URL}}` or `{{IG Handle}}`) in the JSON body and map `full_name`, `profile_headline`, current company, or recent post text straight into columns.

## Cost per 1,000 enriched CRM leads

| Enrichment step | Data Slayer Actor | Cost per 1,000 leads |
|---|---|---:|
| **Fresh LinkedIn profile (100+ fields)** | [`linkedin-profile-scraper`](/scrapers/linkedin-profile-scraper/) | **`$3.20–$4.00`** |
| **Last 3 LinkedIn posts per lead (3K posts)** | [`linkedin-profile-posts-scraper`](/scrapers/linkedin-profile-posts-scraper/) | **`$4.50–$6.00`** |
| **Instagram profile + bio links** | [`instagram-user-info-scraper-cookieless`](/scrapers/instagram-user-info-scraper-cookieless/) | **`$3.00–$4.50`** |

## Pro tips for fast, cheap enrichment

- **Batch where possible:** For scheduled CRM refreshes (e.g. 500 HubSpot contacts every Friday), send 50–100 URLs in a single actor call via n8n/Make instead of 500 separate 1-row calls to avoid paying actor start fees 500 times.
- **Pair with MCP for account research:** Sales engineers can also call these exact actors live inside Claude or Cursor via [Apify MCP](/mcp/) before discovery calls.
