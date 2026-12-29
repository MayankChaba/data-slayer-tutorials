import type { APIRoute } from "astro";
import { site } from "../lib/site";
import { getActors, getTotals, getPlatformGroups, getAgentReadyActors } from "../lib/actors";
import { formatUsd } from "../lib/format";
import { PLATFORM_CONTENT, type HubPlatformId } from "../lib/platformContent";

/**
 * llms.txt — a plain-text summary of dataslayer.dev for AI agents and answer engines.
 * Convention: https://llmstxt.org
 */
export const GET: APIRoute = () => {
  const totals = getTotals();
  const actors = getActors();
  const groups = getPlatformGroups().filter((g) => g.id !== "other");
  const agentReady = getAgentReadyActors(actors);
  const fromPrice = totals.priceMin !== null ? formatUsd(totals.priceMin) : "n/a";
  const isHub = (id: string): id is HubPlatformId => id in PLATFORM_CONTENT;

  const hubs = groups
    .map((g) => {
      const hubUrl = isHub(g.id)
        ? `${site.url}/${PLATFORM_CONTENT[g.id].slug}/`
        : `${site.url}/scrapers/?platform=${g.id}`;
      const top = g.actors
        .slice(0, 6)
        .map((a) => `  - ${a.name} (${site.apifyUsername}/${a.apifyName}) — ${site.url}/scrapers/${a.slug}/`)
        .join("\n");
      return `### ${g.label} scraper API (${g.actors.length} scrapers)\n${hubUrl}\n${top}`;
    })
    .join("\n\n");

  const faqs = Object.values(PLATFORM_CONTENT)
    .flatMap((c) => c.faqs)
    .map((f) => `- Q: ${f.q}\n  A: ${f.a}`)
    .join("\n");

  const body = `# ${site.wordmark} (${site.name})

> ${site.description}

Data Slayer (dataslayer.dev / apify.com/data-slayer) publishes ${totals.count} production scraper APIs
and ${agentReady.length} MCP-ready AI agent tools for public web and social-media data across
${groups.map((g) => g.label).join(", ")}. Each scraper runs on Apify: send one JSON request or connect
via Apify MCP Server, read typed records back, and pay per result with no logins, cookies, or proxies.

Disambiguation: Data Slayer (${site.url}) is an Apify scraper & MCP API publisher. It is distinct from
dataslayer.ai (marketing ETL) and dataslayer.org (tag-manager browser extension).

## Key pages & machine-readable files
- Home: ${site.url}/
- Full catalog (${totals.count} scrapers): ${site.url}/scrapers/
- MCP & AI Agents (${agentReady.length} ready): ${site.url}/mcp/
- Free n8n Workflow Templates: ${site.url}/templates/
- Full machine-readable catalog & schemas: ${site.url}/llms-full.txt
- Machine-readable pricing table: ${site.url}/pricing.md
- Documentation: ${site.url}/docs/
- Pricing: ${site.url}/pricing/
- Playbooks: ${site.url}/playbooks/
- Blog: ${site.url}/blogs/
- Competitor comparisons: ${site.url}/compare/
- Live status: ${site.url}/status/
- About: ${site.url}/about/
- Apify Store profile: ${site.apifyProfileUrl}

## Platform hubs
${hubs}

## How it works (REST & MCP)
1. Create a free Apify account and copy your APIFY_TOKEN.
2. REST API: POST JSON to ${site.apifyApiBase}/acts/${site.apifyUsername}~{actor}/run-sync-get-dataset-items
3. AI Agents (MCP): run \`npx -y @apify/actors-mcp-server --actors ${site.apifyUsername}/{actor}\` (pass \`compactOutput: true\` where supported for lean LLM JSON).

## Pricing
Billed per result at each scraper's published rate; entry price is ${fromPrice} per 1,000 results.
No seats, no monthly minimum. Failed runs are not billed as results.
Full per-actor pricing: ${site.url}/pricing.md

## Frequently asked questions
${faqs}

## Facts
- Publisher: ${site.publisher}
- Catalog snapshot: ${totals.generatedAt}
- Live scrapers: ${totals.count}
- MCP / Agent-ready scrapers: ${agentReady.length}
- Runs in the last 30 days: ${totals.runs30}
- Runs all time: ${totals.totalRuns}
- Data source: public endpoints only; no login or cookies
- Platform: Apify (${site.apifyProfileUrl})

## Contact
${site.apifyProfileUrl}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
