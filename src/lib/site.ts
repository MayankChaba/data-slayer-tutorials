import type { PlatformId } from "./types";

/** Site-wide constants. Change these in one place. */
export const site = {
  name: "dataslayer.dev",
  wordmark: "Data Slayer",
  publisher: "Data Slayer",
  url: "https://dataslayer.dev",
  tagline: "Cookieless Social & Web Data APIs + MCP Tools on Apify",
  description:
    "100+ cookieless scraper APIs and Apify MCP tools for Instagram, LinkedIn, X (Twitter), Facebook, TikTok, Reddit, YouTube, Amazon and more. One Apify token, typed JSON, pay per result.",
  apifyUsername: "data-slayer",
  apifyProfileUrl: "https://apify.com/data-slayer",
  apifyApiBase: "https://api.apify.com/v2",
  githubRepoUrl: "https://github.com/MayankChaba/data-slayer-tutorials",
  consoleUrl: "/console/",
  signInUrl: "/console/",
} as const;

export interface UtmOptions {
  medium: string;
  campaign?: string;
  content?: string;
}

/** Append consistent dataslayer.dev UTM attribution to any Apify Store link. */
export function withApifyUtm(rawUrl: string, opts: UtmOptions): string {
  try {
    const u = new URL(rawUrl);
    if (u.hostname === "apify.com" || u.hostname.endsWith(".apify.com")) {
      u.searchParams.set("utm_source", "dataslayer_dev");
      u.searchParams.set("utm_medium", opts.medium);
      if (opts.campaign) u.searchParams.set("utm_campaign", opts.campaign);
      if (opts.content) u.searchParams.set("utm_content", opts.content);
    }
    return u.toString();
  } catch {
    return rawUrl;
  }
}

export function apifyProfileUrl(opts: UtmOptions): string {
  return withApifyUtm(site.apifyProfileUrl, opts);
}

export function apifyActorUrl(apifyNameOrUrl: string, opts: UtmOptions): string {
  const base = apifyNameOrUrl.startsWith("http")
    ? apifyNameOrUrl
    : `https://apify.com/${site.apifyUsername}/${apifyNameOrUrl}`;
  return withApifyUtm(base, opts);
}

export interface NavItem {
  label: string;
  href: string;
}

/** Primary navigation — all internal URLs include trailing slashes to avoid 308 redirects. */
export const nav: NavItem[] = [
  { label: "Scrapers", href: "/scrapers/" },
  { label: "MCP & Agents", href: "/mcp/" },
  { label: "Docs", href: "/docs/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Playbooks", href: "/playbooks/" },
  { label: "Compare", href: "/compare/" },
];

export interface Platform {
  id: PlatformId;
  label: string;
  short: string;
  /** CSS colour token used for the platform's tint. */
  tint: string;
}

/** Order here is the order platforms appear across the site. */
export const platforms: Platform[] = [
  { id: "instagram", label: "Instagram", short: "IG", tint: "var(--color-instagram)" },
  { id: "linkedin", label: "LinkedIn", short: "in", tint: "var(--color-linkedin)" },
  { id: "twitter", label: "X (Twitter)", short: "X", tint: "var(--color-twitter)" },
  { id: "facebook", label: "Facebook", short: "fb", tint: "var(--color-facebook)" },
  { id: "tiktok", label: "TikTok", short: "tt", tint: "var(--color-tiktok)" },
  { id: "reddit", label: "Reddit", short: "rd", tint: "var(--color-reddit)" },
  { id: "youtube", label: "YouTube", short: "yt", tint: "var(--color-youtube)" },
  { id: "threads", label: "Threads", short: "th", tint: "var(--color-threads)" },
  { id: "amazon", label: "Amazon", short: "az", tint: "var(--color-amazon)" },
  { id: "jobs", label: "Jobs", short: "jb", tint: "var(--color-jobs)" },
];

const OTHER_PLATFORM: Platform = {
  id: "other",
  label: "More Tools",
  short: "··",
  tint: "var(--color-other)",
};

export function getPlatform(id: PlatformId): Platform {
  return platforms.find((platform) => platform.id === id) ?? OTHER_PLATFORM;
}
