---
layout: "use-case"
title: "Scrape X (Twitter) user tweets without login"
description: "Extract tweets from any public Twitter/X account without login. Get full tweet text, likes, retweets, replies, bookmarks, views, media attachments…"
slug: "scrape-twitter-user-tweets-without-login"
date: "2026-10-02"
tags: ["twitter", "how-to", "social media manager"]
target_keyword: "scrape twitter user tweets without login"
actor_username: "data-slayer"
actor_slug: "twitter-user-tweets"
actor_url: "https://apify.com/data-slayer/twitter-user-tweets"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "eabd6a5180068300"
neuronwriter_score: 85
status: "published"
updated: "2026-12-29"
---

[`data-slayer/twitter-user-tweets`](https://apify.com/data-slayer/twitter-user-tweets?utm_source=dataslayer_dev&utm_medium=playbook&utm_campaign=scrape-twitter-user-tweets-without-login) lets you extract structured X (Twitter) data with **no login, no cookies, and no proxy management**. Extract tweets from any public Twitter/X account without login. Get full tweet text, likes, retweets, replies, bookmarks, views, media attachments, hashtags, mentions, and author profiles. No cookies, no authentication, no API key. JSON/CSV/Excel export.

## Cost math (real Apify rates)

Billed strictly per result returned through Apify (plus `$0.0002` actor start). No monthly subscription or seat minimum.

| Run size | Standard tier (`$2.50 / 1K`) | Volume tier (`$1.50 / 1K`) |
|---|---:|---:|
| **100 results** | `$0.25` | `$0.15` |
| **1,000 results** | `$2.50` | `$1.50` |
| **10,000 results** | `$25.00` | `$15.00` |

## Key input parameters

| Parameter | Type | What it controls |
|---|---|---|
| `userId` *(required)* | `string` | Enter a handle such as nasa or @nasa, a profile URL such as https://x.com/nasa, or a numeric user ID. |
| `maxItems` | `integer` | Optional hard limit on unique dataset rows. Pinned duplicates count once. |
| `includeReplies` | `boolean` | Keep replies returned by the account timeline. |
| `includeReposts` | `boolean` | Keep native reposts returned by the account timeline. |
| `maxPages` | `integer` | Preserved for saved inputs. The run stops at maxItems or this page limit, whichever comes first. |

## Real output fields (16 documented)

| Field | Type | Description |
|---|---|---|
| `tweet_id` | `string` | Tweet ID |
| `created_at` | `string` | Posted |
| `text` | `string` | Text |
| `lang` | `string` | Language |
| `favorites` | `integer / string` | Likes |
| `retweets` | `integer / string` | Retweets |
| `replies` | `integer / string` | Replies |
| `quotes` | `integer / string` | Quotes |
| `bookmarks` | `integer / string` | Bookmarks |
| `views` | `string / integer` | Views |

*Showing 10 of 16 fields. Inspect the full schema and live sample record on [`/scrapers/twitter-user-tweets/`](/scrapers/twitter-user-tweets/).*

## Practical tips for production runs

- **Start with a bounded test run:** Test 10–25 items first using Apify's free monthly credit to verify exact column names before scheduling bulk jobs.
- **Export or pipe automatically:** Download datasets directly as **JSON, CSV, or Excel**, or connect `data-slayer/twitter-user-tweets` to Google Sheets, Airtable, n8n, Make, or Clay via the standard Apify integration.
- **Zero cookie risk:** Because every run reads public endpoints only, you never expose personal accounts or burn time refreshing expired sessions.
- **AI agents & MCP:** Wire `data-slayer/twitter-user-tweets` into Claude Desktop or Cursor via [Apify MCP](/mcp/) using the MCP tab in the quickstart block above.
