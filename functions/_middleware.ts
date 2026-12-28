import consolidatedRedirects from "../src/data/consolidated-redirects.json";

interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

const REDIRECT_MAP: Record<string, string> = Object.fromEntries(
  (consolidatedRedirects as Array<{ from: string; to: string }>).map((r) => [r.from, r.to]),
);

export const onRequest = async (context: PagesContext): Promise<Response> => {
  const url = new URL(context.request.url);

  // 1. Canonicalize www.dataslayer.dev -> dataslayer.dev with a permanent 301 redirect.
  if (url.hostname === "www.dataslayer.dev") {
    url.hostname = "dataslayer.dev";
    return Response.redirect(url.toString(), 301);
  }

  // 2. Enforce consolidated 301 redirects (merged doorway clones, /resources/*, retired /scrapers/no-actor/).
  const exactTarget = REDIRECT_MAP[url.pathname];
  if (exactTarget) {
    return Response.redirect(new URL(exactTarget, url.origin).toString(), 301);
  }

  const response = await context.next();

  // 3. Prevent Cloudflare Pages preview/default subdomains from being indexed.
  if (url.hostname.endsWith(".pages.dev")) {
    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
};
