# Data Slayer (`dataslayer.dev`) — Cookieless Social & Web Data APIs + Apify MCP Tools

Official website, live actor catalog, playbooks, and MCP documentation for **[Data Slayer](https://dataslayer.dev/)** — published on Apify Store as **[`data-slayer`](https://apify.com/data-slayer?utm_source=github&utm_medium=repo_readme&utm_campaign=dataslayer_dev)**.

> **Disambiguation:** Data Slayer (`dataslayer.dev` / `apify.com/data-slayer`) publishes 109 cookieless web & social data scraper APIs and Apify MCP tools. It is not affiliated with `dataslayer.ai` (marketing ETL) or `dataslayer.org` (tag-manager browser extension).

## Key Links

- **Live Catalog (109 public scrapers across 10 platforms):** [dataslayer.dev/scrapers/](https://dataslayer.dev/scrapers/)
- **MCP & AI Agents Hub (32 MCP-ready actors with `compactOutput`):** [dataslayer.dev/mcp/](https://dataslayer.dev/mcp/)
- **Free n8n Workflow Templates (Downloadable JSON):** [dataslayer.dev/templates/](https://dataslayer.dev/templates/)
- **Interactive Pricing Calculator:** [dataslayer.dev/pricing/](https://dataslayer.dev/pricing/)
- **Machine-Readable Endpoints for AI Agents:**
  - Summary: [`https://dataslayer.dev/llms.txt`](https://dataslayer.dev/llms.txt)
  - Full catalog & schemas: [`https://dataslayer.dev/llms-full.txt`](https://dataslayer.dev/llms-full.txt)
  - Live per-actor pricing: [`https://dataslayer.dev/pricing.md`](https://dataslayer.dev/pricing.md)
- **Playbooks & Benchmarks:** [dataslayer.dev/playbooks/](https://dataslayer.dev/playbooks/) · [dataslayer.dev/blogs/](https://dataslayer.dev/blogs/)
- **Competitor Comparisons:** [dataslayer.dev/compare/](https://dataslayer.dev/compare/) (vs Apify Official, PhantomBuster, HarvestAPI, ScrapeCreators, RapidAPI, DIY Playwright, Bright Data, ScrapingBee, ScraperAPI)

## Quickstart with Claude Desktop / Cursor (Apify MCP)

```json
{
  "mcpServers": {
    "apify-dataslayer": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--actors",
        "data-slayer/instagram-post-details,data-slayer/instagram-search-reels,data-slayer/linkedin-profile-scraper,data-slayer/reddit-scraper,data-slayer/youtube-scraper,data-slayer/amazon-scraper"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## Local Development

```bash
npm ci
npm run dev      # Astro dev server
npm run build    # Static build + dist/_redirects generation
```

Requires Node `>=22.12.0`. Deploys automatically to Cloudflare Pages (`dataslayer-hub`) on push to `main`.
