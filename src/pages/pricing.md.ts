import type { APIRoute } from "astro";
import { site } from "../lib/site";
import { getPlatformGroups, getTotals, isAgentReady, hasCompactOutput } from "../lib/actors";
import { formatUsd } from "../lib/format";

/**
 * /pricing.md — Machine-readable pricing table for AI agents, LLMs, and procurement tools.
 * Generated at build time directly from src/data/actors.json.
 */
export const GET: APIRoute = () => {
  const totals = getTotals();
  const groups = getPlatformGroups();
  const fromPrice = totals.priceMin !== null ? formatUsd(totals.priceMin) : "n/a";

  const sections = groups
    .map((group) => {
      const header = `## ${group.label} (${group.actors.length} scrapers)\n\n| Scraper | Apify Actor ID | Standard / 1K | Lowest Tier / 1K | Actor Start | MCP Ready | URL |\n|---|---|---:|---:|---:|:---:|---|`;
      const rows = group.actors.map((a) => {
        const std = a.pricing?.per1k != null ? formatUsd(a.pricing.per1k) : "see Apify";
        const low = a.pricing?.per1kFrom != null ? formatUsd(a.pricing.per1kFrom) : "see Apify";
        const start = a.pricing?.startUsd != null ? formatUsd(a.pricing.startUsd) : "$0";
        const mcp = hasCompactOutput(a) ? "Yes (compactOutput)" : isAgentReady(a) ? "Yes" : "Via Apify MCP";
        return `| ${a.name.replace(/\|/g, "/")} | \`${site.apifyUsername}/${a.apifyName}\` | ${std} | ${low} | ${start} | ${mcp} | ${site.url}/scrapers/${a.slug}/ |`;
      });
      return `${header}\n${rows.join("\n")}`;
    })
    .join("\n\n");

  const body = `# Pricing — ${site.wordmark} (${site.name})

> Live pay-per-result pricing across ${totals.count} cookieless web & social data scraper APIs on Apify Store (${site.apifyProfileUrl}).
> Snapshot updated: ${totals.generatedAt}

## Billing Model
- **Model:** Pay-per-event / pay-per-result billed directly through your Apify account.
- **Monthly minimum:** $0 (no seat fees, no forced subscriptions).
- **Free tier:** Every new Apify account includes free monthly platform usage credit to test any actor end-to-end.
- **Entry price:** From ${fromPrice} per 1,000 results.
- **Failed runs:** Failed runs are not billed for dataset results.
- **Volume discounts:** Higher Apify tiers (Bronze, Silver, Gold, Platinum, Diamond) automatically unlock lower per-1,000 result rates where listed.

${sections}

## Machine-Readable Endpoints
- Site summary: ${site.url}/llms.txt
- Full actor & schema index: ${site.url}/llms-full.txt
- MCP setup guide: ${site.url}/mcp/
- Apify Store publisher profile: ${site.apifyProfileUrl}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
