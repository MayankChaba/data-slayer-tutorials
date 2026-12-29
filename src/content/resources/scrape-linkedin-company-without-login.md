---
layout: "use-case"
title: "Scrape LinkedIn company without login"
description: "LinkedIn Company Scraper - extract public data cookieless."
slug: "scrape-linkedin-company-without-login"
date: "2026-11-04"
generated_at: "2026-11-01"
tags: []
target_keyword: "scrape linkedin company without login"
actor_username: "data-slayer"
actor_slug: "linkedin-company-scraper"
actor_url: "https://apify.com/data-slayer/linkedin-company-scraper"
persona: "sales / BD lead"
content_type: "how-to"
neuronwriter_brief_id: "57e423cccd804771"
neuronwriter_score: 89
status: "published"
updated: "2026-12-29"
---

[`data-slayer/linkedin-company-scraper`](https://apify.com/data-slayer/linkedin-company-scraper?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-linkedin-company-without-login) lets you extract structured LinkedIn data with **no login, no cookies, and no proxy management**. LinkedIn Company Scraper - extract public data cookieless.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.0001` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$4.00 / 1K`) | Volume tier (`$3.00 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.40` | `$0.30` |
| **1,000 results** | `$4.00` | `$3.00` |
| **10,000 results** | `$40.00` | `$30.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `companyUrls` | `array` | One or more LinkedIn company URLs (e.g. https://www.linkedin.com/company/google/) or bare company slugs (e.g. microsoft). Also... |
| `linkedin_url` | `string` | Optional single LinkedIn company URL for backwards compatibility with existing integrations. Used when 'LinkedIn Company URL(s)... |
| `company_insights` | `boolean` | Adds headcount trends, hiring trends, notable alumni, job openings by function, and median employee tenure. Billed at $40 per 1... |
| `get_funding_rounds` | `boolean` | Adds the company's Crunchbase funding round history. Billed at $20 per 1,000 results, charged only when funding rounds are retu... |
| `includeRecentPosts` | `boolean` | Optional paid add-on ($5.00 to $3.50 per 1,000 companies, charged only when posts are found; paid Apify plans only). Attaches u... |
| `includeAiInsights` | `boolean` | Optional paid add-on ($3.00 to $2.10 per 1,000 companies, charged only on success; paid Apify plans only). Adds AI company summ... |

## Real output fields (1228 documented)

| Field | Type | Description |
|---|---|---|
| `crunchbase_url` | `null` | Structured field returned per record |
| `founded_year` | `null` | Structured field returned per record |
| `funding` | `null` | Structured field returned per record |
| `investors` | `null` | Structured field returned per record |
| `stock_info` | `null` | Structured field returned per record |
| `tagline` | `null` | Structured field returned per record |
| `about_industry` | `string` | Structured field returned per record |
| `additional_information` | `string` | Structured field returned per record |
| `background_cover_image_url` | `string` | Structured field returned per record |
| `company_id` | `string` | Structured field returned per record |

*Showing 10 of 1228 fields. Inspect the full schema and live sample record on [`/scrapers/linkedin-company-scraper/`](/scrapers/linkedin-company-scraper/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/linkedin-company-scraper` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Add `data-slayer/linkedin-company-scraper` to [`@apify/actors-mcp-server`](/mcp/) so Claude Desktop, Cursor, or custom agents can call it directly.
