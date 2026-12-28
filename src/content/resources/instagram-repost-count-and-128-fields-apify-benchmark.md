---
title: "How to Extract Instagram repost_count, Plays & 128 Fields Without Login"
description: "Why standard Instagram scrapers miss repost_count, audio metadata and creator fields — and how to extract 128 structured fields per post or Reel via API or MCP."
date: "2026-12-28"
updated: "2026-12-28"
content_type: "article"
actor_slug: "instagram-post-details"
categories: instagram
tags:
  - Instagram
  - Analytics
---

Influencer agencies, UGC trackers, and social analytics teams rely on Instagram post and Reel metrics to evaluate campaign ROI. Yet most generic Instagram scrapers only return basic likes, comment counts, and a raw caption — silently dropping **`repost_count`**, share signals, audio track metadata, and full creator attributes.

## What complete post intelligence includes

[`data-slayer/instagram-post-details`](https://apify.com/data-slayer/instagram-post-details?utm_source=dataslayer_dev&utm_medium=blog&utm_campaign=instagram-repost-count-and-128-fields-apify-benchmark) extracts **128+ structured fields** from any public Instagram post, carousel, or Reel URL without requiring an Instagram login or session cookie:

- **Full engagement signals:** Likes, comments, play/view counts, shares, saves, and `repost_count`.
- **Audio & music attribution:** Track title, artist, original-audio flags, and audio IDs for spotting viral Reel sounds early.
- **Creator context embedded per row:** Follower counts, verification status, category, and profile URLs so you do not need a second enrichment call for basic reporting.
- **LLM-ready `compactOutput` mode:** When calling the actor from an AI agent via Apify MCP, pass `compactOutput: true` to shrink the payload by over 90% while keeping core metrics intact.

## Comparing cost and coverage

Because billing is strictly pay-per-result on Apify (no monthly subscription minimum), pulling 1,000 post or Reel URLs for a campaign audit takes one POST request and exports cleanly to JSON, CSV, or Excel. Inspect the live field schema on [`/scrapers/instagram-post-details/`](/scrapers/instagram-post-details/) or compare approaches on [Data Slayer vs Apify Official Scrapers](/compare/apify-official/).
