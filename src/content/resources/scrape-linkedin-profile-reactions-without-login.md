---
layout: "use-case"
title: "Scrape LinkedIn profile reactions without login"
description: "Extract posts reacted to by public LinkedIn profiles, including action labels, post text, authors, timestamps, engagement counts, reaction breakdowns…"
slug: "scrape-linkedin-profile-reactions-without-login"
date: "2026-12-12"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape linkedin profile reactions without login"
actor_username: "data-slayer"
actor_slug: "linkedin-profile-reactions"
actor_url: "https://apify.com/data-slayer/linkedin-profile-reactions"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "0f6bb28b3d79f109"
neuronwriter_score: 96
status: "published"
updated: "2026-12-29"
---

[`data-slayer/linkedin-profile-reactions`](https://apify.com/data-slayer/linkedin-profile-reactions?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-linkedin-profile-reactions-without-login) lets you extract structured LinkedIn data with **no login, no cookies, and no proxy management**. Extract posts reacted to by public LinkedIn profiles, including action labels, post text, authors, timestamps, engagement counts, reaction breakdowns, attachments, and shared-post context. Batch up to 1,000 profiles and export JSON, CSV, or Excel—no LinkedIn cookies or login required.

## Cost math (real Apify rates)

Billed strictly per result returned at `$2.00 / 1K` (`$0` actor start). No monthly minimum.

| Run size | Estimated cost (`$2.00 / 1K`) |
|---|---:|
| **100 results** | `$0.20` |
| **1,000 results** | `$2.00` |
| **10,000 results** | `$20.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `profile_urls` *(required)* | `array` | Required. Add 1–1,000 public LinkedIn profile URLs in linkedin.com/in/… format. Regional LinkedIn hosts are accepted. Tracking... |
| `max_reactions_per_profile` | `integer` | Maximum number of unique reaction records to save for each profile. Enter 0 to fetch all available reactions, with a 100-page s... |
| `posted_within` | `string` | Only save reactions to posts published within this time window. Choose Any time to keep all available reactions. |

## Real output fields (39 documented)

| Field | Type | Description |
|---|---|---|
| `reaction_id` | `string` | Deterministic SHA-256 identity for this profile and reacted-to post. |
| `reacting_profile_url` | `string` | Canonical LinkedIn profile URL supplied in the input. |
| `reacting_profile_identifier` | `string` | Public identifier from the canonical profile URL. |
| `reacting_profile_name` | `string` | Display name parsed from the public reaction action when the action follows a recognized form. |
| `reaction_action` | `string` | Public action label such as “Name likes this”. It does not claim an exact reaction subtype beyond the supplied label. |
| `reaction_target` | `string` | Type of content that received the reaction, such as Post. |
| `post_id` | `string` | Numeric LinkedIn post ID stored as a string for precision safety. |
| `post_urn` | `string` | Source post URN, or a URN derived from an unambiguous post URL. |
| `post_url` | `string` | Canonical reacted-to LinkedIn post URL with tracking parameters removed. |
| `post_text` | `string` | Post text |

*Showing 10 of 39 fields. Inspect the full schema and live sample record on [`/scrapers/linkedin-profile-reactions/`](/scrapers/linkedin-profile-reactions/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/linkedin-profile-reactions` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/linkedin-profile-reactions` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
