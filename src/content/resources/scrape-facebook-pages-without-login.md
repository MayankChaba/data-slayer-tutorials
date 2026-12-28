---
title: "How to search & scrape Facebook Pages by keyword without login"
description: "Discover public Facebook business pages by keyword — page names, URLs, Facebook IDs, verification badges and profile images — with no cookies or Meta Graph API review."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-facebook-pages-without-login"
actor_username: "data-slayer"
actor_slug: "facebook-search-pages"
actor_url: "https://apify.com/data-slayer/facebook-search-pages"
content_type: "how-to"
categories: facebook
tags:
  - Facebook
  - Lead Gen
---

Meta locked down public Page Search in the Graph API years ago behind strict App Review. [`data-slayer/facebook-search-pages`](https://apify.com/data-slayer/facebook-search-pages?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-facebook-pages-without-login) lets you search public Facebook Pages by any `query` (niche + city, brand category, or local service) with **no Facebook login and no cookies**, returning clean rows with `name`, `url`, `profile_url`, `facebook_id`, `is_verified`, and `image`.

## Cost math (real Apify rates)

Billed per page result returned (plus `$0.002` actor start).

| Run size | Standard tier (`$7.00 / 1K`) | Volume tier (`$5.00 / 1K`) | Typical use |
|---|---:|---:|---|
| **100 pages** | `$0.70` | `$0.50` | Local SMB prospect list for 1 city + niche |
| **1,000 pages** | `$7.00` | `$5.00` | Regional agency lead-gen campaign |
| **10,000 pages** | `$70.00` | `$50.00` | National directory discovery across niches |

## Three workflows teams run daily

1. **Local B2B lead discovery:** Search `"med spa Austin"` or `"roofing contractor Dallas"` to collect active local businesses, then pass the returned `url` list into [`data-slayer/facebook-page-details`](/scrapers/facebook-page-details/) to pull public emails, phones, websites, and ratings.
2. **Competitor ad monitoring setup:** Find all regional brand pages in a vertical and feed their `facebook_id` values into [`data-slayer/facebook-ads-library-scraper`](/scrapers/facebook-ads-library-scraper/) to track active Meta ad creatives.
3. **Automated prospect pipelines in n8n / Make:** Schedule keyword searches across a list of cities, deduplicate on `facebook_id`, and push new SMB pages straight to Airtable or HubSpot.

## Practical tips & gotchas

- **Pair niche + location in `query`:** Facebook search returns much higher-precision local business pages when you run `"dental clinic Chicago"` instead of broad single-word queries.
- **Bound pagination with `maxItems`:** Set `maxItems: 100` and `maxPages: 5` on initial tests so you only pay for high-relevance top results.
- **Inspect real sample data:** View an actual returned record on [`/scrapers/facebook-search-pages/`](/scrapers/facebook-search-pages/).
