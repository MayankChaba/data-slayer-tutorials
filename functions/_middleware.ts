interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

export const onRequest = async (context: PagesContext): Promise<Response> => {
  const url = new URL(context.request.url);

  // Canonicalize www.dataslayer.dev -> dataslayer.dev with a permanent 301 redirect.
  if (url.hostname === "www.dataslayer.dev") {
    url.hostname = "dataslayer.dev";
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();

  // Prevent Cloudflare Pages preview/default subdomains from being indexed.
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
