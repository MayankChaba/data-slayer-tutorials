interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<{ success: boolean }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  LEADS_DB?: D1Database;
  LEAD_WEBHOOK_URL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLen: number): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const onRequestPost = async (context: PagesContext): Promise<Response> => {
  try {
    const contentType = context.request.headers.get("content-type") ?? "";
    let payload: Record<string, unknown> = {};
    if (contentType.includes("application/json")) {
      payload = (await context.request.json()) as Record<string, unknown>;
    } else if (contentType.includes("form")) {
      const fd = await context.request.formData();
      payload = Object.fromEntries(fd.entries());
    } else {
      return json({ ok: false, error: "Unsupported content type." }, 415);
    }

    // Silent honeypot for spam bots.
    if (clean(payload.website, 120).length > 0) {
      return json({ ok: true, id: "ok" }, 200);
    }

    const name = clean(payload.name, 120);
    const email = clean(payload.email, 160).toLowerCase();
    const company = clean(payload.company, 160);
    const platform = clean(payload.platform, 80);
    const actorSlug = clean(payload.actor_slug, 120);
    const monthlyVolume = clean(payload.monthly_volume, 80);
    const useCase = clean(payload.use_case, 3000);
    const sourcePage = clean(payload.source_page, 200) || "/contact/";

    if (name.length < 2) {
      return json({ ok: false, error: "Please enter your name." }, 400);
    }
    if (!EMAIL_RE.test(email)) {
      return json({ ok: false, error: "Please enter a valid work email address." }, 400);
    }
    if (useCase.length < 10) {
      return json({ ok: false, error: "Please share a sentence or two about your use case." }, 400);
    }

    const id = `dsq_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
    const createdAt = new Date().toISOString();
    const ipCountry = context.request.headers.get("cf-ipcountry") ?? "";

    if (!context.env.LEADS_DB) {
      return json({ ok: false, error: "Lead storage is temporarily unavailable." }, 503);
    }

    await context.env.LEADS_DB.prepare(
      `INSERT INTO quote_requests (id, created_at, name, email, company, platform, actor_slug, monthly_volume, use_case, source_page, ip_country, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
    )
      .bind(id, createdAt, name, email, company, platform, actorSlug, monthlyVolume, useCase, sourcePage, ipCountry)
      .run();

    // Optional real-time webhook fan-out when configured in Cloudflare Pages env vars.
    if (context.env.LEAD_WEBHOOK_URL) {
      try {
        await fetch(context.env.LEAD_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: `New dataslayer.dev quote request (${id}): ${name} <${email}> | ${company || "n/a"} | ${platform} (${monthlyVolume}) | ${useCase.slice(0, 220)}`,
            id,
            createdAt,
            name,
            email,
            company,
            platform,
            actorSlug,
            monthlyVolume,
            useCase,
          }),
        });
      } catch {
        // D1 write already succeeded; never fail the user on webhook timeouts.
      }
    }

    return json({ ok: true, id, createdAt }, 200);
  } catch {
    return json({ ok: false, error: "Could not submit your request. Please try again." }, 500);
  }
};
