---
layout: "use-case"
title: "Scrape LinkedIn post reactions without login"
description: "Extract people and entities that reacted to public LinkedIn posts. Get reaction type, name, headline, LinkedIn URL, IDs, and timestamps in clean JSON or…"
slug: "scrape-linkedin-post-reactions-without-login"
date: "2026-12-04"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape linkedin post reactions without login"
actor_username: "data-slayer"
actor_slug: "linkedin-post-reactions"
actor_url: "https://apify.com/data-slayer/linkedin-post-reactions"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "05a569e233721474"
neuronwriter_score: 94
status: "published"
updated: "2026-12-29"
---

[`data-slayer/linkedin-post-reactions`](https://apify.com/data-slayer/linkedin-post-reactions?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-linkedin-post-reactions-without-login) lets you extract structured LinkedIn data with **no login, no cookies, and no proxy management**. Extract people and entities that reacted to public LinkedIn posts. Get reaction type, name, headline, LinkedIn URL, IDs, and timestamps in clean JSON or CSV—no cookies or LinkedIn login required.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (`$0` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$2.00 / 1K`) | Volume tier (`$1.50 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.20` | `$0.15` |
| **1,000 results** | `$2.00` | `$1.50` |
| **10,000 results** | `$20.00` | `$15.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `post_urls` | `array` | Add 1–1,000 LinkedIn post URLs. Supported formats include linkedin.com/posts/…-activity-…, linkedin.com/posts/…-ugcPost-…, and... |
| `max_reactions_per_post` | `integer` | Maximum number of matching reactions to save for each post. Enter 0 to fetch all available reactions, with a 100-page safety ca... |
| `reaction_types` | `array` | Choose which LinkedIn reactions to keep. “All reaction types” ignores the other selections. |
| `includeEngagerProfile` | `boolean` | Optional paid add-on ($4.00 to $3.20 per 1,000 reactions, charged only on success; paid Apify plans only). Enriches each reacto... |
| `includeAiInsights` | `boolean` | Optional paid add-on ($3.00 to $2.10 per 1,000 reactions, charged only on success; paid Apify plans only). Adds AI ICP summary,... |

## Real output fields (13 documented)

| Field | Type | Description |
|---|---|---|
| `post_url` | `string` | The normalized LinkedIn post URL requested by the user. |
| `post_id` | `string` | The LinkedIn post's numeric identifier, kept as a string to avoid 64-bit precision loss. |
| `reaction_urn` | `string` | LinkedIn reaction URN derived from the reactor URN and post URN; null when the required source identifiers are unavai... |
| `reaction_type` | `string` | The stable LinkedIn reaction category returned by the source. |
| `reactor_entity_type` | `string` | Whether the reactor identifiers represent a person, company, or an unresolved entity. |
| `reactor_name` | `string` | Reactor display name. |
| `reactor_headline` | `string` | Reactor LinkedIn headline or position; blank and placeholder values become null. |
| `reactor_linkedin_url` | `string` | LinkedIn URL supplied for the reacting person or company. |
| `reactor_id` | `string` | Encoded LinkedIn profile or company identifier without its URN prefix. |
| `reactor_image_url` | `string` | Validated media image URL; LinkedIn profile-page URLs masquerading as images become null. |

*Showing 10 of 13 fields. Inspect the full schema and live sample record on [`/scrapers/linkedin-post-reactions/`](/scrapers/linkedin-post-reactions/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/linkedin-post-reactions` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Add `data-slayer/linkedin-post-reactions` to [`@apify/actors-mcp-server`](/mcp/) so Claude Desktop, Cursor, or custom agents can call it directly.
