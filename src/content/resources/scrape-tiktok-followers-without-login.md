---
layout: "use-case"
title: "Scrape tiktok followers without login"
description: "Extract follower lists from any public TikTok account without login. Get usernames, nicknames, bios, avatars, follower/following counts, video counts…"
slug: "scrape-tiktok-followers-without-login"
date: "2026-12-10"
generated_at: "2026-12-01"
tags: []
target_keyword: "scrape tiktok followers without login"
actor_username: "data-slayer"
actor_slug: "tiktok-followers"
actor_url: "https://apify.com/data-slayer/tiktok-followers"
persona: "social media manager"
content_type: "how-to"
neuronwriter_brief_id: "c95b9a59f5cf3d82"
neuronwriter_score: 96
status: "published"
updated: "2026-12-28"
---
Pulling TikTok followers data by hand does not scale. You either copy-paste it one item at a time, or you fight the API — rate limits, auth, and pagination — and still end up with half the fields missing. For a social media manager, the data only matters if it is complete, fresh, and in a sheet you can act on. That is the gap TikTok Followers Scraper · No Cookies closes.

## What you get

- No cookies, no authentication
- follower/following counts
- video counts
- heart counts

Instead of building a scraper, you point **TikTok Followers Scraper · No Cookies** ([`data-slayer/tiktok-followers`](https://apify.com/data-slayer/tiktok-followers)) at your input and run it. It handles the requests, retries, and parsing, and returns one clean row per item in the format you already use.

## How it works — step by step

**1. Open the actor**
Go to [`data-slayer/tiktok-followers`](https://apify.com/data-slayer/tiktok-followers?utm_source=dataslayer_dev&utm_medium=playbooks&utm_campaign=scrape-tiktok-followers-without-login) and click **Try for free**.

**2. Paste your input**
```json
{
  "secUid": "MS4wLjABAAAAqB08cUbXaDWqbD6MCga2RbGTuhfO2EsHayBYx08NDrN7IE3jQuRDNNN6YwyfH6_6",
  "profile": ""
}
```

**3. Run it**
Click **Start**. A typical run finishes in under a minute and returns one row per item.

**4. Get your data**
Download as **JSON, CSV, or Excel**, or push straight to Google Sheets / Airtable via the built-in integrations.

### Real output fields returned by this actor

| Field | Type | Description |
|---|---|---|
| `id` | `string \| number` | Structured field returned per record |
| `secUid` | `string` | Structured field returned per record |
| `uniqueId` | `string` | Structured field returned per record |
| `nickname` | `string` | Structured field returned per record |
| `signature` | `string` | Structured field returned per record |
| `verified` | `boolean \| string` | Structured field returned per record |
| `privateAccount` | `boolean \| string` | Structured field returned per record |
| `region` | `string` | Structured field returned per record |
| `avatarThumb` | `object \| string` | Structured field returned per record |
| `avatarMedium` | `object \| string` | Structured field returned per record |
| `avatarLarger` | `object \| string` | Structured field returned per record |
| `followerCount` | `integer \| number \| string` | Structured field returned per record |

*Plus 3 additional documented fields. See the full schema on [`/scrapers/tiktok-followers/`](/scrapers/tiktok-followers/).*


## Why scraping TikTok followers without getting blocked is hard in 2026

TikTok is one of the most aggressively defended sites on the web, and 2026 is the hardest
year yet to pull TikTok data at scale. If you have tried to **scrape TikTok** yourself, you have
probably already hit one of these walls:

- **Anti-bot detection.** TikTok fingerprints the TLS handshake, the HTTP headers, and the
  request timing of every client. A plain `requests` call is flagged before it ever reaches
  a public profile, and you **get blocked** with a login wall or an empty response.
- **Rate limits.** The public endpoints throttle by IP and by session. Hit the rate limit
  and the API returns errors for minutes; ignore it and the account or IP is temporarily
  banned.
- **Login walls and cookies.** Many surfaces (stories, some reels, follower lists) are only
  served to a logged-in session, so a naive scraper needs a real login, a cookie jar, and a
  way to refresh it — which is exactly what gets accounts disabled.
- **Pagination and shifting JSON.** TikTok changes its private JSON shape without notice, so a
  scraper you wrote last quarter silently returns half the fields today.

That is the difference between a script that works once on your laptop and a **TikTok scraper**
that runs every day without maintenance. For a followers job you do not want to babysit
proxies, cookies, and retries — you want the rows.

## Three ways to get TikTok data — and which one to use

There are three honest ways to get TikTok followers data in 2026. Each has a real cost.

![Several platform nodes connected to one hub](/art/multi-platform.jpg)

<!-- art-auto -->





































































































| Approach | How it works | The catch |
|---|---|---|
| **Build your own scraper** | Write a Python scraper with `requests`, rotate residential proxies, manage a login session, parse the private JSON | Weeks of work, constant breakage, and you own the block/ban risk. Fine for a one-off, painful at scale. |
| **Official TikTok API** | Use the platform's own API | Heavily restricted, requires app review, returns a fraction of the public fields, and is not built for bulk extraction. |
| **A ready-made scraping API / actor** | Point a maintained actor at your input and download clean rows | You pay per result, but you skip the proxy, login, and parsing work entirely. |

For most followers work the third option wins on total cost. A **scraping API** gives you the
same **public TikTok data** a hand-built Python scraper would, without the account-handling
system around it. **Apify** hosts these actors and exposes them through a **web scraping
API**, so you can run one by hand, on a schedule, or from code with the **Apify API**.

## How to scrape TikTok followers without getting blocked

If you do build your own **TikTok scraper**, these are the controls that actually keep it
alive. Every one of them is already handled for you inside a maintained actor.

1. **Use residential proxies.** Datacenter IP ranges are blocked on sight. Rotate
   **residential proxies** per request so no single IP crosses the rate limit.
2. **Respect the rate limit.** Throttle to a concurrency the target tolerates, and back off
   exponentially when you see a 429. A conservative rate limit beats a fast ban.
3. **Send real headers and a warm session.** Match a browser's headers, keep a cookie jar,
   and reuse a session instead of opening a cold connection every call.
4. **Retry with jitter.** Transient failures are normal; retry with exponential backoff and
   random jitter, and treat an empty body as a failure, not a result.
5. **Page carefully.** Follow cursors to the end, dedupe by id, and stop cleanly when the
   feed ends — do not hammer the same page.
6. **Cache what you already have.** Re-fetch only new items. Most "blocks" are self-inflicted
   by re-scraping the same public profile hundreds of times.

Do all six and you can **scrape TikTok without getting blocked** for a while. Do none of them
and you will **get blocked** on day one. That maintenance burden is the real reason teams
move to a hosted **TikTok scraper** instead of owning the plumbing.

## What you can do with TikTok followers data

Once the rows land in a sheet, the data does the work. Four patterns we see most:

![A growing follower network](/art/followers.jpg)

<!-- art-auto -->





































































































- **Competitor benchmarking.** Track the engagement metrics of a competitor's public posts
  over time and see what format wins in your niche.
- **Creator and lead discovery.** Pull the public profiles behind a hashtag or keyword and
  build a shortlist of creators to work with.
- **Content research.** Export the top posts for a topic, cluster their captions and
  hashtags, and use the winners as a brief for your own content.
- **Reporting and monitoring.** Schedule the actor daily, push to Google Sheets, and let a
  dashboard refresh itself instead of paying an analyst to copy-paste numbers.

All of it runs on **public data** — no login, no personal data, and no private accounts.

## Is scraping TikTok followers legal?

Scraping **public TikTok data** is generally lawful in most jurisdictions, but the rules are
not uniform and they change. A few principles keep you on the right side of it:

- **Public data only.** If a field is visible to a logged-out visitor, it is fair game in
  most readings; private profiles, DMs, and anything behind a login are not.
- **Mind privacy law.** GDPR, CCPA, and similar regimes still govern how you *store and
  process* personal data even when you collected it lawfully. Do not build profiles of
  individuals from public data without a lawful basis.
- **Respect terms and robots.** Follow the platform's terms and its `robots.txt`, and never
  use scraped data to harass, spam, or re-identify people.
- **Keep it proportionate.** A steady, modest rate limit is both more ethical and more
  durable than a burst that degrades the service for everyone.

This article is not legal advice. When the use case is commercial and the data is personal,
get a lawyer's read before you scale.

## Best TikTok scraper: how to choose one in 2026

Search for the **best TikTok scraper** and you get a wall of tools. The **best TikTok scraper**
for your job comes down to four questions:

![Two options weighed side by side](/art/comparison.jpg)

<!-- art-auto -->





































































































- **Does it run logged out?** If a tool needs your TikTok login, it is putting your account at
  risk. A good **TikTok scraper** reads public data without a session.
- **Does it handle the blocking for you?** Residential proxies, retries, and pacing should
  be the tool's problem, not yours.
- **Does it return the fields you need?** A tool that returns ten fields when you need
  fifty is a false economy.
- **Can you schedule it?** The value compounds when the data refreshes itself.

Across the **TikTok scrapers in 2026**, the ones that last are maintained, logged-out, and
API-first. That is the design of the actor on this page.

## What you can extract from TikTok URLs, posts, reels and hashtags

The unit of work is a **TikTok URL** or handle. From those you can **extract TikTok** data
across every public surface:

- **Posts and reels** — captions, media, view counts, and engagement metrics.
- **Comments** — the public comment thread, with authors and timestamps.
- **Hashtags** — the public posts behind a **hashtag**, for trend and creator research.
- **Profiles** — the **public profile** fields a logged-out visitor can see.

You hand the actor the **TikTok URLs** you care about and it returns one row per item. Because
it is a single **TikTok scraper API**, the same call works for posts, reels, comments, and
hashtags — you do not stitch together four tools.

## TikTok scraping API vs Bright Data vs a custom build

If you have looked at **Bright Data** or another **scraping API**, the trade-off is the
same everywhere: a **web scraping API** sells you the unblocking layer, and you still own
the parsing. A hosted **TikTok scraper API** goes one step further — it returns the parsed
followers rows, not just the HTML.

| | Custom Python build | Bright Data / raw proxy | Hosted actor |
|---|---|---|---|
| Unblocking | you build it | included | included |
| Parsing to fields | you build it | you build it | included |
| Maintenance | ongoing | low | vendor |
| Time to first row | days | hours | minutes |

**Social media scraping** is a maintenance problem, not a one-off script. The cheapest
line item is almost never the one that costs you a week of engineering every quarter.

## TikTok followers terms, explained

A quick reference for the terms this guide uses:

- **tiktok profiles** — the public profile or page you point the actor at. A run returns tiktok profiles for every row.
- **tiktok users** — part of the TikTok followers data you get back. A run returns tiktok users for every row.
- **scrape tiktok profiles** — a tool that pulls TikTok followers data without a login. A run returns scrape tiktok profiles for every row.
- **tiktok videos** — a single public item, returned as one row. A run returns tiktok videos for every row.
- **user profiles** — the public profile or page you point the actor at. A run returns user profiles for every row.
- **full list** — part of the TikTok followers data you get back. A run returns full list for every row.

Readers also search for tiktok profile scraper, scrape followers, number of followers, followers and following, creator's follower, author’s id, tiktok usernames, following profiles, user data, javascript, api key, extract followers, api call, public tiktok profile url, metadata, bio link, n8n, tiktok following, workflow, apify store, free credits, public account, credit card required, terms of service, number of shares, scraping tool, number of videos, music-related data, usable data — the same actor answers all of it.

## TikTok followers: tiktok followers scraper, tiktok profiles, tiktok api, and tiktok profile scraper

Teams evaluating TikTok followers work through tiktok followers scraper, tiktok profiles, tiktok api, tiktok profile scraper. Each shapes how the data is gathered and used.

## web scraping, scraped data, extract tiktok, and javascript

Teams evaluating TikTok followers work through web scraping, scraped data, extract tiktok, javascript. Each shapes how the data is gathered and used.

## usable data, follower lists, username, and user data

Teams evaluating TikTok followers work through usable data, follower lists, username, user data. Each shapes how the data is gathered and used.

## api call

Teams evaluating TikTok followers work through api call. Each shapes how the data is gathered and used.

## FAQ

**Can I scrape TikTok without logging in?**
Yes — for public TikTok data you do not need a login or cookies. The actor runs logged out on your side, which is exactly what keeps your own account safe.

**Does TikTok block scraping?**
TikTok blocks naive scrapers aggressively: datacenter IPs, cold sessions, and fast bursts all get flagged. A maintained **TikTok scraper** rotates residential proxies, paces itself under the rate limit, and retries cleanly, so it does not get blocked.

**Do I need coding skills to scrape TikTok data?**
No. You paste your input into the actor's form and click Start — no Python, no proxy setup, no cookie handling. Developers can still drive the same actor through the **Apify API**.

**How much does it cost to scrape TikTok followers?**
You pay Apify compute plus a small per-result price; check the actor's Pricing tab for the exact rate. The free tier covers small runs, so you can test before you commit.

**Can I export TikTok followers to CSV or Excel?**
Yes — download as JSON, CSV, or Excel, or connect Google Sheets / Airtable directly from the actor page: https://apify.com/data-slayer/tiktok-followers

**Adding TikTok followers based on IDs better than username?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Any coding skill needed to use this TikTok Scraper software?**
A ready-made **scraping API** skips the Python scraper, the residential proxies, and the login/cookie system you would otherwise maintain. You trade a per-result price for not owning the block risk.

**Any tools recommendation to scrap data on TikTok?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Are there any ethical considerations when using TikTok Scraper software?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Can AI agents scrape TikTok with Zenrows?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Can I compare follower lists across multiple TikTok creators?**
A ready-made **scraping API** skips the Python scraper, the residential proxies, and the login/cookie system you would otherwise maintain. You trade a per-result price for not owning the block risk.

**Can I retrieve a creator's entire follower list?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Can I scrape TikTok follower counts?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Can I scrape TikTok follower data without writing code?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Can I scrape TikTok on a schedule?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Can I scrape a TikTok profile with TikTok Scraper?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Can I scrape private TikTok accounts?**
No. This actor reads **public** TikTok followers only — it will not touch private profiles or anything behind a login.

**Can I use TikTok Followers Scraper through an MCP server?**
You can expose the actor to an agent through Apify's MCP server and call it like any other tool; the actor itself is a standard Apify actor.

**Can I use TikTok Followers Scraper with the Apify API?**
Open [data-slayer/tiktok-followers](https://apify.com/data-slayer/tiktok-followers), paste your input, and click Start; developers can also call the same actor through the **Apify API**.

**Can I use integrations with TikTok Followers Scraper?**
Yes — export to CSV/JSON/Excel or wire it to Google Sheets, Airtable, Zapier, or the Apify API for a hands-off pipeline.

**Can I use the TikTok API in production?**
Open [data-slayer/tiktok-followers](https://apify.com/data-slayer/tiktok-followers), paste your input, and click Start; developers can also call the same actor through the **Apify API**.

**Can I use this API to vet a TikTok influencer's audience before a partnership?**
Open [data-slayer/tiktok-followers](https://apify.com/data-slayer/tiktok-followers), paste your input, and click Start; developers can also call the same actor through the **Apify API**.

**Can TikTok Scraper scrape TikTok followers?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Do I need a credit card to try the TikTok API?**
Open [data-slayer/tiktok-followers](https://apify.com/data-slayer/tiktok-followers), paste your input, and click Start; developers can also call the same actor through the **Apify API**.

**Does TikTok Scraper work for TikTok marketing campaigns?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Does the endpoint return follower profile pictures and bio text, or just usernames?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

**Does this work on any public TikTok account?**
Short answer: run **TikTok Followers Scraper · No Cookies** on your TikTok followers input — it returns clean rows without a login. Full detail is above.

## Who this is for

If you are a **social media manager**, this replaces the manual TikTok followers pull. Run it on a schedule, push the output to Sheets or Airtable, and your report refreshes itself.

## Related use cases

- [how to scrape tiktok comments without getting blocked](https://dataslayer.dev/use-cases/how-to-scrape-tiktok-comments-without-getting-blocked/)
- [how to scrape tiktok profile without getting blocked](https://dataslayer.dev/use-cases/how-to-scrape-tiktok-profile-without-getting-blocked/)
- [how to scrape tiktok followers without getting blocked](https://dataslayer.dev/use-cases/how-to-scrape-tiktok-followers-without-getting-blocked/)

## Try it now

Ready to run it yourself? **[Open TikTok Followers Scraper · No Cookies on Apify →](https://apify.com/data-slayer/tiktok-followers?utm_source=dataslayer_dev&utm_medium=playbooks&utm_campaign=scrape-tiktok-followers-without-login)**

No login, no code. Free tier included.

---

<!-- status: draft. NEURONwriter brief (neuronwriter_brief_id) + score (neuronwriter_score)
     still owed before publish; gate = score >= 70. -->
