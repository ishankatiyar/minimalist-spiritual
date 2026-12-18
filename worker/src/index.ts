/**
 * Counts letters offered on Dear Kanha, and the browsers that offered them.
 *
 * A request carries two random identifiers and nothing else: one for the
 * letter, so a retry is never counted twice, and one for the browser, so each
 * browser is counted once. No letter content, name or address is received or
 * stored.
 */

interface Env {
  DB: D1Database;
  /** A long random secret, set with `wrangler secret put HASH_SALT`. */
  HASH_SALT: string;
  /** Comma-separated origins allowed to send counts. */
  ALLOWED_ORIGINS: string;
}

const MAX_BODY_BYTES = 200;
const RATE_WINDOW_SECONDS = 600;
const MAX_LETTERS_PER_WINDOW = 20;
const KEEP_SUBMISSIONS_SECONDS = 7 * 24 * 60 * 60;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

let hashKey: Promise<CryptoKey> | undefined;

/** A keyed hash, so stored values can't be matched to a browser or address without the secret. */
async function hash(env: Env, purpose: string, value: string) {
  hashKey ??= crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(env.HASH_SALT),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    await hashKey,
    new TextEncoder().encode(`${purpose}:${value}`),
  );
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

const now = () => Math.floor(Date.now() / 1000);

function corsHeaders(origin: string | null, env: Env): Record<string, string> {
  const allowed = env.ALLOWED_ORIGINS.split(",").map((value) => value.trim());
  if (!origin || !allowed.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
}

/** Reads `{ submissionId, visitorId }` and rejects anything else. */
async function readIds(request: Request) {
  const declared = Number(request.headers.get("Content-Length") ?? 0);
  if (declared > MAX_BODY_BYTES) return null;
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return null;

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return null;
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;

  const { submissionId, visitorId, ...rest } = body as Record<string, unknown>;
  if (Object.keys(rest).length > 0) return null;
  if (typeof submissionId !== "string" || !UUID.test(submissionId)) return null;
  if (typeof visitorId !== "string" || !UUID.test(visitorId)) return null;
  return { submissionId, visitorId };
}

/** Counts this request against its network address. Returns false once the limit is reached. */
async function withinRateLimit(request: Request, env: Env) {
  const address = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const window = Math.floor(now() / RATE_WINDOW_SECONDS);
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (key, window, hits) VALUES (?1, ?2, 1)
     ON CONFLICT (key, window) DO UPDATE SET hits = hits + 1
     RETURNING hits`,
  )
    .bind(await hash(env, "address", address), window)
    .first<{ hits: number }>();
  return (row?.hits ?? 0) <= MAX_LETTERS_PER_WINDOW;
}

async function countLetter(env: Env, submissionId: string, visitorId: string) {
  // A batch runs as one transaction. Each UPDATE adds changes(), the number of
  // rows the INSERT just before it added: 1 for something new, 0 for a repeat.
  const [submission] = await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO submissions (id, created_at) VALUES (?1, ?2)").bind(
      submissionId,
      now(),
    ),
    env.DB.prepare("UPDATE counters SET value = value + changes() WHERE name = 'letters'"),
    env.DB.prepare("INSERT OR IGNORE INTO visitors (id_hash) VALUES (?1)").bind(
      await hash(env, "visitor", visitorId),
    ),
    env.DB.prepare("UPDATE counters SET value = value + changes() WHERE name = 'visitors'"),
  ]);
  return submission.meta.changes === 1;
}

async function readTotals(env: Env) {
  const { results } = await env.DB.prepare("SELECT name, value FROM counters").all<{
    name: string;
    value: number;
  }>();
  const total = (name: string) => results.find((row) => row.name === name)?.value ?? 0;
  return { letters: total("letters"), visitors: total("visitors") };
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const origin = request.headers.get("Origin");
    const cors = corsHeaders(origin, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: cors["Access-Control-Allow-Origin"] ? 204 : 403, headers: cors });
    }

    if (pathname === "/v1/letters") {
      if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, { Allow: "POST", ...cors });
      // Browsers always send Origin on these requests. Anything else is refused.
      if (!cors["Access-Control-Allow-Origin"]) return json({ error: "forbidden" }, 403, {});

      const ids = await readIds(request);
      if (!ids) return json({ error: "invalid_request" }, 400, cors);

      if (!(await withinRateLimit(request, env))) {
        return json({ error: "too_many_requests" }, 429, { "Retry-After": String(RATE_WINDOW_SECONDS), ...cors });
      }

      const counted = await countLetter(env, ids.submissionId, ids.visitorId);
      return json({ counted }, counted ? 201 : 200, cors);
    }

    if (pathname === "/v1/stats") {
      if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405, { Allow: "GET", ...cors });
      return new Response(JSON.stringify(await readTotals(env)), {
        headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=60", ...cors },
      });
    }

    return json({ error: "not_found" }, 404, cors);
  },

  async scheduled(_controller, env) {
    const currentWindow = Math.floor(now() / RATE_WINDOW_SECONDS);
    await env.DB.batch([
      env.DB.prepare("DELETE FROM rate_limits WHERE window < ?1").bind(currentWindow - 1),
      env.DB.prepare("DELETE FROM submissions WHERE created_at < ?1").bind(now() - KEEP_SUBMISSIONS_SECONDS),
    ]);
  },
} satisfies ExportedHandler<Env>;
