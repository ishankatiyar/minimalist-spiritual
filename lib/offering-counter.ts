/**
 * Tells the counter that a letter was offered. Only two random identifiers are
 * sent: one for this letter and one for this browser. Never the letter itself.
 *
 * Counting is skipped entirely when NEXT_PUBLIC_COUNTER_URL is not set.
 */
const endpoint = process.env.NEXT_PUBLIC_COUNTER_URL?.replace(/\/+$/, "");

const VISITOR_KEY = "dear-kanha:visitor";
const RETRY_DELAY_MS = 3000;

let sessionVisitorId: string | undefined;

/** A random id kept in this browser, so each browser is counted once. */
function visitorId() {
  try {
    const saved = localStorage.getItem(VISITOR_KEY);
    if (saved) return saved;
    const created = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, created);
    return created;
  } catch {
    // Storage is blocked, so the id lasts only as long as this page.
    return (sessionVisitorId ??= crypto.randomUUID());
  }
}

async function send(body: string) {
  const response = await fetch(`${endpoint}/v1/letters`, {
    method: "POST",
    // Plain text avoids an extra preflight request for every letter.
    headers: { "Content-Type": "text/plain" },
    body,
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
  });
  if (response.status >= 500) throw new Error("Counter unavailable");
}

/** Fire and forget: the offering never waits for, or depends on, the counter. */
export function countOffering() {
  if (!endpoint || typeof crypto.randomUUID !== "function") return;

  // The same letter id is reused for the retry, so it is never counted twice.
  const body = JSON.stringify({ submissionId: crypto.randomUUID(), visitorId: visitorId() });
  send(body).catch(() => {
    setTimeout(() => send(body).catch(() => {}), RETRY_DELAY_MS);
  });
}
