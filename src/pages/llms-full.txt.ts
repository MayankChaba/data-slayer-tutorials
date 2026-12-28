import type { APIRoute } from "astro";
import { site } from "../lib/site";
import { getPlatformGroups, getTotals, isAgentReady, hasCompactOutput } from "../lib/actors";
import { formatUsd } from "../lib/format";

/**
 * /llms-full.txt — Complete plain-text catalog, pricing, MCP metadata, and
 * output field index for AI agents and answer engines.
 */
export const GET: APIRoute = () => {
  const totals = getTotals();
  const groups = getPlatformGroups();

  const sections = groups
    .map((g) => {
      const items = g.actors
        .map((a) => {
          const price = a.pricing?.per1kFrom != null ? `${formatUsd(a.pricing.per1kFrom)}/1K (from)` : "see Apify";
          const flags = [
            isAgentReady(a) ? "MCP/AGENTS" : null,
            hasCompactOutput(a) ? "compactOutput" : null,
          ]
            .filter(Boolean)
            .join(", ");
          const fields = a.output.slice(0, 10).map((f) => f.key).join(", ");
          const inputs = (a.input?.fields ?? []).slice(0, 8).map((f) => f.key).join(", ");
          return [
            `### ${a.name}`,
            `- Actor ID: ${site.apifyUsername}/${a.apifyName}`,
            `- Docs URL: ${site.url}/scrapers/${a.slug}/`,
            `- Apify URL: ${a.apifyUrl}`,
            `- Price: ${price}`,
            `- 30-day runs: ${a.stats.runs30}`,
            flags ? `- Agent features: ${flags}` : null,
            `- Summary: ${a.description}`,
            inputs ? `- Key input params: ${inputs}` : null,
            fields ? `- Sample output fields (${a.output.length} total): ${fields}` : null,
          ]
            .filter(Boolean)
            .join("\n");
        })
        .join("\n\n");
      return `## ${g.label} (${g.actors.length} scrapers)\n\n${items}`;
    })
    .join("\n\n");

  const body = `# ${site.wordmark} (${site.name}) — Full Catalog & Schema Index

> ${site.description}
> Publisher: ${site.publisher} on Apify Store (${site.apifyProfileUrl}).
> Disambiguation: Data Slayer (dataslayer.dev / apify.com/data-slayer) is an Apify web-data scraper and MCP API publisher. It is NOT affiliated with dataslayer.ai (marketing ETL) or dataslayer.org (GTM browser extension).

## Global Facts
- Snapshot updated: ${totals.generatedAt}
- Live public scrapers: ${totals.count}
- Runs (last 30 days): ${totals.runs30}
- Runs (all time): ${totals.totalRuns}
- Auth: Single APIFY_TOKEN across all actors; no social logins, cookies, or proxies needed
- REST run endpoint: POST ${site.apifyApiBase}/acts/${site.apifyUsername}~{actor}/run-sync-get-dataset-items
- MCP Server: npx -y @apify/actors-mcp-server --actors ${site.apifyUsername}/{actor}
- Machine-readable pricing: ${site.url}/pricing.md
- Compact summary: ${site.url}/llms.txt

${sections}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
