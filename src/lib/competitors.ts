import { getTotals, getAgentReadyActors } from "./actors";

export interface Competitor {
  slug: string;
  name: string;
  url: string;
  positioning: string;
  summary: string;
  rows: [string, string, string][];
  faqs: { q: string; a: string }[];
}

function buildCompetitors(): Competitor[] {
  const totals = getTotals();
  const agentCount = getAgentReadyActors().length;
  const n = totals.count;

  return [
    {
      slug: "apify-official",
      name: "Apify Official Scrapers",
      url: "https://apify.com/apify",
      positioning: "general-purpose first-party Apify actors",
      summary:
        "Apify's own actors cover broad scraping workflows, while Data Slayer specializes in deep cookieless social endpoints with richer schemas (such as Instagram repost_count and 128 fields per post/Reel), faster lightweight runtimes, and opt-in compactOutput for MCP AI agents.",
      rows: [
        ["Scope", `${n} specialized social & web actors`, "General-purpose actors across the web"],
        ["Instagram post fields", "128+ fields including repost_count & audio metadata", "Core post metrics; some newer fields omitted"],
        ["AI-agent / MCP payloads", `${agentCount} MCP-ready actors with opt-in compactOutput`, "Standard full JSON responses"],
        ["Login / cookies", "Not required — public endpoints only", "Not required for public endpoints"],
        ["Pricing model", "Pay per result (from $0.45–$1.50/1K on core IG/X)", "Pay per result or compute-based"],
        ["Runtime footprint", "256–512 MB lightweight API actors", "Varies (browser-based actors use more compute)"],
      ],
      faqs: [
        { q: "Why pick Data Slayer over an official Apify actor?", a: "When you need deeper social fields (like Instagram repost_count, creator enrichment, or LinkedIn engagement lists), lightweight no-browser speed, or lean compactOutput JSON for Claude/Cursor MCP workflows." },
        { q: "Do Data Slayer actors work with the same Apify account and token?", a: "Yes. Every Data Slayer actor runs on Apify with your existing APIFY_TOKEN, Apify datasets, schedules, n8n/Make nodes, and Apify MCP Server." },
        { q: "When is an official Apify actor the better fit?", a: "When you need a general website crawler (such as Website Content Crawler or Cheerio/Playwright Crawler) for arbitrary domains outside Data Slayer's prebuilt catalog." },
      ],
    },
    {
      slug: "phantombuster",
      name: "PhantomBuster",
      url: "https://phantombuster.com/",
      positioning: "a browser-automation & cookie-based lead-gen SaaS",
      summary:
        "PhantomBuster automates LinkedIn and Instagram actions by reusing your logged-in browser session cookie — which exposes accounts to rate limits and bans, and locks you into $69–$439/month subscription tiers. Data Slayer reads public social data with zero cookies and bills strictly per result on Apify.",
      rows: [
        ["Login / session cookies", "Never required — zero account-ban risk", "Requires your LinkedIn/Instagram session cookie"],
        ["Pricing model", "Pay per result, $0/month minimum on Apify", "Monthly SaaS plans ($69–$439+/mo) + execution slots"],
        ["Daily rate caps", "Scales cleanly across bulk URLs & searches", "Tight daily limits to protect your logged-in account"],
        ["Developer & MCP access", "REST API, JS/Python SDKs, n8n, Make, Apify MCP", "UI-first workflows with limited API ergonomics"],
        ["Output formats", "Typed JSON (up to 150+ fields), CSV, Excel", "CSV / Google Sheets exports"],
        ["Best for", "Engineering, growth ops & AI agents needing reliable bulk public data", "Non-technical reps automating logged-in outreach actions"],
      ],
      faqs: [
        { q: "Is Data Slayer a safer PhantomBuster alternative for LinkedIn and Instagram?", a: "Yes for data extraction. Because Data Slayer never uses your personal LinkedIn or Instagram cookie, you cannot trigger session checkpoints or account restrictions while building lead lists or monitoring content." },
        { q: "Can Data Slayer send DMs or connection requests like PhantomBuster?", a: "No. Data Slayer is strictly read-only public data extraction. Use it to build and enrich clean lists safely, then handle outreach separately." },
        { q: "How does cost compare at 10,000 profiles?", a: "With pay-per-result billing, you pay only for the rows returned — no wasted monthly subscription fee when you run campaigns intermittently." },
      ],
    },
    {
      slug: "harvestapi",
      name: "HarvestAPI",
      url: "https://apify.com/harvestapi",
      positioning: "an Apify social scraping publisher",
      summary:
        "HarvestAPI and Data Slayer both publish cookieless social scrapers on the Apify Store. Data Slayer covers a wider multi-platform catalog (109 actors across 10 platforms including Instagram, LinkedIn, X, Facebook, TikTok, Reddit, YouTube, Threads, and Amazon) with 32 MCP-ready actors and opt-in compactOutput.",
      rows: [
        ["Catalog breadth", `${n} public actors across 10 platforms`, "Focused set of social actors (strongest on LinkedIn)"],
        ["Instagram depth", "33 dedicated IG actors (posts, reels, stories, reposts, contacts)", "Smaller Instagram footprint"],
        ["AI-agent / MCP support", `${agentCount} actors with MCP & compactOutput support`, "Standard Apify MCP compatibility"],
        ["Login / cookies", "Not required — public data only", "Not required for cookieless actors"],
        ["Pricing & billing", "Pay per result on Apify; no monthly minimum", "Pay per result / actor-specific tiers on Apify"],
        ["Machine-readable docs", "Live /llms.txt, /llms-full.txt, and /pricing.md", "Apify Store READMEs"],
      ],
      faqs: [
        { q: "How do Data Slayer and HarvestAPI compare on Apify?", a: "Both run on Apify with one token and cookieless endpoints. Data Slayer offers broader multi-platform coverage (109 actors across 10 platforms), deep Instagram/Facebook/Reddit/YouTube coverage, and explicit compactOutput modes for AI agents." },
        { q: "Can I mix actors from both publishers in one workflow?", a: "Yes — Apify lets you combine any actors under a single account, token, and n8n/Make/MCP setup." },
      ],
    },
    {
      slug: "scrapecreators",
      name: "ScrapeCreators",
      url: "https://scrapecreators.com/",
      positioning: "a standalone credit-based social scraping REST API",
      summary:
        "ScrapeCreators provides a clean standalone REST API for social platforms billed via prepaid API credits. Data Slayer runs inside the Apify ecosystem, giving you pay-per-result pricing, built-in scheduling, dataset exports (CSV/Excel), native n8n/Make/Zapier nodes, and official Apify MCP Server support out of the box.",
      rows: [
        ["Ecosystem & integrations", "Native Apify Console, schedules, n8n, Make, Zapier, MCP", "Standalone REST API (custom glue code for exports/schedules)"],
        ["Catalog size", `${n} specialized actors across 10 platforms`, "Focused social endpoints"],
        ["Pricing model", "Pay per result via Apify (no separate credit bundle lock-in)", "Prepaid credit packs / API subscriptions"],
        ["Non-developer exports", "1-click CSV, Excel, JSON, Google Sheets via Apify Console", "Developer-only JSON responses"],
        ["AI-agent readiness", `Native @apify/actors-mcp-server + ${agentCount} agent-ready actors`, "Requires custom tool wrapper"],
      ],
      faqs: [
        { q: "When should I pick Data Slayer over ScrapeCreators?", a: "When you want no-code CSV/Excel exports, scheduled runs, native n8n/Make/Zapier nodes, or instant Claude/Cursor MCP integration without writing wrapper infrastructure." },
        { q: "Can developers still call Data Slayer like a synchronous REST API?", a: "Yes. Every actor supports POST /v2/acts/data-slayer~{actor}/run-sync-get-dataset-items to return JSON records in a single HTTP request." },
      ],
    },
    {
      slug: "rapidapi",
      name: "RapidAPI Social Endpoints",
      url: "https://rapidapi.com/",
      positioning: "a fragmented third-party API marketplace",
      summary:
        "Buying individual social scraping APIs on RapidAPI forces you into separate monthly subscriptions ($20–$200/mo each), inconsistent schemas, and manual pagination code. Data Slayer unifies 109 scrapers behind one Apify token with pay-per-result billing, automatic pagination, CSV/Excel exports, and MCP support.",
      rows: [
        ["Billing model", "Pay per result across all 109 actors ($0/mo minimum)", "Separate monthly subscription per vendor/platform"],
        ["Pagination & bulk runs", "Handled automatically inside each actor", "You write cursor loops, retries, and rate-limit backoff"],
        ["Schema consistency", "Documented typed JSON + CSV/Excel datasets", "Raw, undocumented upstream JSON per vendor"],
        ["Vendor reliability", "Maintained & monitored by one publisher (Data Slayer)", "Single-dev endpoints frequently break or disappear"],
        ["No-code & MCP", "Built-in Apify Console, n8n, Make, Zapier, MCP", "Manual HTTP requests only"],
      ],
      faqs: [
        { q: "Why use Data Slayer on Apify instead of subscribing to RapidAPI endpoints?", a: "You avoid paying multiple fixed monthly subscriptions for intermittent workloads, skip writing pagination/retry logic, and get built-in CSV exports, schedules, and MCP support under one token." },
      ],
    },
    {
      slug: "browser-automation",
      name: "DIY Playwright / Puppeteer",
      url: "https://playwright.dev/",
      positioning: "self-hosted headless browser scraping",
      summary:
        "Building your own Playwright or Puppeteer scrapers gives full control over arbitrary sites, but for social platforms it means renting residential proxies, babysitting logged-in cookies, paying for heavy browser RAM, and fixing broken DOM selectors every month. Data Slayer replaces that stack with one cookieless API call.",
      rows: [
        ["Time to production", "Minutes — pick an actor and send JSON", "Days to weeks of scraper + proxy engineering"],
        ["Anti-bot & proxies", "Handled inside each actor", "You buy, rotate, and debug residential proxies"],
        ["Login & cookie risk", "Zero logins required (public data only)", "Burner accounts regularly checkpointed or banned"],
        ["Compute cost", "Lightweight 256–512 MB pay-per-result actors", "1–4 GB RAM per headless Chromium worker"],
        ["Ongoing maintenance", "Maintained for you by Data Slayer", "Every DOM or API change breaks your pipeline"],
      ],
      faqs: [
        { q: "When should I still write a custom Playwright scraper?", a: "When you need to scrape private authenticated dashboards, take visual screenshots, or crawl niche sites that aren't covered by prebuilt actors." },
      ],
    },
    {
      slug: "scrapingbee",
      name: "ScrapingBee",
      url: "https://www.scrapingbee.com/",
      positioning: "a general-purpose web scraping API",
      summary:
        "ScrapingBee fetches arbitrary web pages behind proxies and headless browsers, returning HTML or extracted content. Data Slayer is purpose-built for structured social and marketplace data: 109 prebuilt actors return typed JSON records with zero selectors or parsers to write.",
      rows: [
        ["What it is", `${n} prebuilt actors for structured social & web data`, "A general-purpose HTML/JS rendering API"],
        ["Best for", "Ready-to-use social, creator, lead & product records", "Fetching arbitrary web pages across the open web"],
        ["Pricing model", "Pay per result on Apify ($0/mo minimum)", "Monthly credit-based SaaS tiers"],
        ["Data coverage", "Instagram, LinkedIn, X, Facebook, TikTok, Reddit, YouTube, Threads, Amazon, Jobs", "General web HTML; social parsing left to you"],
        ["Login / cookies", "Not required — public data only", "Depends on the target site"],
        ["AI-agent / MCP", `Native Apify MCP + ${agentCount} agent-ready actors`, "Custom wrapper needed"],
      ],
      faqs: [
        { q: "Is Data Slayer a ScrapingBee alternative?", a: "For social media, YouTube, Reddit, and Amazon data, yes. ScrapingBee returns page HTML and leaves parsing to you; Data Slayer returns typed JSON records ready for analytics, CRMs, or AI agents." },
        { q: "When should I use ScrapingBee instead?", a: "When you need to render arbitrary custom websites outside Data Slayer's 10 supported platforms." },
      ],
    },
    {
      slug: "bright-data",
      name: "Bright Data",
      url: "https://brightdata.com/",
      positioning: "an enterprise proxy & web-data platform",
      summary:
        "Bright Data is an enterprise proxy and dataset vendor built for large multi-source data programs with enterprise onboarding. Data Slayer gives developers, growth teams, and AI agents instant self-serve access to 109 cookieless scrapers on Apify with transparent pay-per-result pricing and zero monthly commitments.",
      rows: [
        ["What it is", `${n} self-serve cookieless scrapers on Apify`, "Enterprise proxy network + datasets + scraping APIs"],
        ["Best for", "Fast structured social/web data with zero onboarding friction", "Enterprise-scale proxy infrastructure and custom feeds"],
        ["Pricing model", "Transparent pay per result ($0/mo minimum)", "Usage tiers / enterprise commitments (check their site)"],
        ["Setup time", "1 Apify token, 1 POST or MCP call", "KYC/compliance onboarding & product setup"],
        ["AI-agent / MCP", `32 MCP-ready actors with compactOutput`, "Separate Bright Data MCP / API products"],
      ],
      faqs: [
        { q: "Is Data Slayer a Bright Data alternative?", a: "For self-serve social media, Reddit, YouTube, and Amazon extraction without proxy management or enterprise minimums, yes. Bright Data is broader if you need raw residential/ISP proxy networks." },
      ],
    },
    {
      slug: "scraperapi",
      name: "ScraperAPI",
      url: "https://www.scraperapi.com/",
      positioning: "a proxy-backed HTML scraping API",
      summary:
        "ScraperAPI rotates proxies and retries failed HTTP requests so you can fetch raw HTML pages. Data Slayer operates higher up the stack: instead of raw HTML you have to parse and maintain, you receive typed JSON rows directly from 109 maintained Apify actors.",
      rows: [
        ["What it is", `${n} prebuilt scrapers returning typed JSON rows`, "A proxy-backed HTTP/HTML scraping API"],
        ["Best for", "Structured social & marketplace data with zero parsing", "Fetching raw web pages behind anti-bot defenses"],
        ["Pricing model", "Pay per result on Apify ($0/mo minimum)", "Monthly credit-based plans"],
        ["Output", "Typed JSON, CSV, Excel & MCP tool responses", "Raw HTML (structured endpoints limited)"],
        ["Maintenance", "Maintained by Data Slayer when platforms change", "You maintain your own HTML parsers and selectors"],
      ],
      faqs: [
        { q: "Is Data Slayer a ScraperAPI alternative?", a: "For Instagram, LinkedIn, X, Facebook, TikTok, Reddit, YouTube, and Amazon data, yes — you get clean JSON records immediately instead of writing HTML parsers." },
      ],
    },
  ];
}

export const COMPETITORS: Competitor[] = buildCompetitors();

export function getCompetitor(slug: string): Competitor | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}
