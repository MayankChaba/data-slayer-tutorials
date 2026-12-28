---
title: "Giving AI Agents Live Social & Web Data with Apify MCP and compactOutput"
description: "Architecture guide for wiring Claude, Cursor, ChatGPT and autonomous research agents to cookieless social scraper APIs without blowing up context windows."
date: "2026-12-28"
updated: "2026-12-28"
content_type: "article"
actor_slug: "instagram-search-reels"
categories: mcp
tags:
  - MCP
  - AI Agents
---

Most scraper APIs were designed for batch ETL jobs into Snowflake or BigQuery, not for AI agents with finite context windows. When an LLM calls a traditional scraper and gets 400 KB of deeply nested CDN URLs and raw thumbnails back, it burns tokens, hallucinates fields, or hits context limits after three records.

## Three design rules for agent-ready scraping tools

1. **Zero authentication friction:** An autonomous agent cannot solve a CAPTCHA or refresh an expired Instagram/LinkedIn cookie. Every Data Slayer actor reads public data cookielessly behind a single `APIFY_TOKEN`.
2. **Opt-in `compactOutput` payloads:** Across Data Slayer's highest-demand actors (including Instagram Post Details, Instagram Reels Search, Instagram Profile Scraper, and LinkedIn Profile Scraper), enabling `compactOutput: true` strips redundant media arrays and drops response size by **80–95%** without breaking default full-schema workflows for existing ETL users.
3. **Standardized MCP discovery:** By exposing actors through the official `@apify/actors-mcp-server`, Claude Desktop, Cursor, Windsurf, and LangGraph/CrewAI agents automatically read each actor's typed JSON input schema and invoke single-item or bounded batch runs on demand.

## Where to start

Browse all 32 agent-ready actors and copy a ready-to-run MCP config on the [MCP & AI Agents hub](/mcp/), or point your agent directly at [`/llms-full.txt`](/llms-full.txt) and [`/pricing.md`](/pricing.md) for machine-readable catalog and pricing discovery.
