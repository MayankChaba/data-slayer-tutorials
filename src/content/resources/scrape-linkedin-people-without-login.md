---
title: "How to search LinkedIn People by ICP filters without cookies or Sales Navigator"
description: "Find B2B decision-makers on LinkedIn by job title, seniority, function, company and location — cookieless, pay per result, and MCP-ready with compactOutput."
date: "2026-10-23"
updated: "2026-12-28"
slug: "scrape-linkedin-people-without-login"
actor_username: "data-slayer"
actor_slug: "linkedin-people-search"
actor_url: "https://apify.com/data-slayer/linkedin-people-search"
content_type: "how-to"
categories: linkedin
tags:
  - LinkedIn
  - B2B Sales
---

Building an ICP prospect list on LinkedIn typically forces you to pay for Sales Navigator seats and risk your personal cookie inside browser scrapers. [`data-slayer/linkedin-people-search`](https://apify.com/data-slayer/linkedin-people-search?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-linkedin-people-without-login) filters public LinkedIn profiles directly by `keywords`, `job_title`, `seniority`, `function`, `company_name`, `company_linkedin_urls`, and `location` — with **no LinkedIn login, no cookies, and opt-in `compactOutput: true`** for AI agents.

## Cost math (real Apify rates)

Billed strictly per profile returned (`$4.00 / 1K`, `$0` actor start fee).

| Run size | Rate (`$4.00 / 1K`) | Typical use |
|---|---:|---|
| **100 prospects** | `$0.40` | Buying committee mapping across 15 target accounts |
| **1,000 prospects** | `$4.00` | Targeted outbound campaign list |
| **10,000 prospects** | `$40.00` | Full quarterly TAM segment build |

## Three workflows teams run daily

1. **Account-based buying committee mapping:** Pass a list of target `company_linkedin_urls` alongside `seniority` (`VP`, `Director`, `C-Suite`) and `function` (`Marketing`, `Engineering`, `Sales`) to find every decision-maker inside your target accounts.
2. **Enrich-then-personalize pipeline:** Pipe the resulting profile URLs into [`data-slayer/linkedin-profile-scraper`](/scrapers/linkedin-profile-scraper/) for full work history and into [`data-slayer/linkedin-profile-posts-scraper`](/scrapers/linkedin-profile-posts-scraper/) for recent post hooks.
3. **AI-agent SDR sourcing via MCP:** Connect `data-slayer/linkedin-people-search` through [Apify MCP](/mcp/) with `compactOutput: true` so Claude can build a clean shortlist of Heads of Growth at US Series B SaaS companies in one prompt.

## Practical tips & gotchas

- **Combine 2–3 tight filters instead of one broad keyword:** Pairing `job_title` + `location` + `company_linkedin_urls` yields dramatically cleaner ICP matches than a bare keyword search.
- **Need full Sales Navigator lead filters?** Also check [`data-slayer/linkedin-sales-navigator-leads-scraper`](/scrapers/linkedin-sales-navigator-leads-scraper/).
- **Inspect every filter parameter:** See the full input schema on [`/scrapers/linkedin-people-search/`](/scrapers/linkedin-people-search/).
