/* =====================================================================
   /api/wishes — the congratulations wall
   GET  → latest wishes (newest first) + total count
   POST → add a wish { name, msg, lang, website }   ("website" is a
          honeypot: real guests never see or fill it, bots do)

   Storage: Upstash Redis (Vercel Marketplace). One list holds the
   wishes as JSON; a small per-IP counter limits spam.
   ===================================================================== */
import { Redis } from "@upstash/redis";

const LIST_KEY = "hwed:wishes";
const MAX_KEEP = 1000;          // list is trimmed to the newest 1000
const PAGE = 100;               // wishes returned per GET
const NAME_MAX = 40;
const MSG_MAX = 400;
// Generous on purpose: mobile carriers put many guests behind one shared IP,
// so this only stops floods. Bots are caught separately by the honeypot.
const RATE_LIMIT = 30;          // posts …
const RATE_WINDOW_S = 10 * 60;  // … per 10 minutes per IP

let redis;
function db() {
  if (!redis) {
    // The Vercel ⇄ Upstash integration sets KV_REST_API_*; plain Upstash uses UPSTASH_REDIS_REST_*.
    const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    if (!url || !token) throw new Error("Redis is not configured (missing REST URL/token env vars)");
    redis = new Redis({ url, token });
  }
  return redis;
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

// collapse whitespace, drop control characters, trim to length
function clean(s, max) {
  return String(s ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

export async function GET() {
  try {
    const r = db();
    const [items, count] = await Promise.all([r.lrange(LIST_KEY, 0, PAGE - 1), r.llen(LIST_KEY)]);
    // @upstash/redis auto-parses JSON values
    const wishes = items.map((w) => (typeof w === "string" ? JSON.parse(w) : w));
    return json({ wishes, count });
  } catch (err) {
    console.error("GET /api/wishes failed:", err);
    return json({ error: "Could not load wishes" }, 500);
  }
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid request" }, 400); }

  if (body && body.website) return json({ ok: true }, 200); // honeypot: pretend success, store nothing

  const name = clean(body?.name, NAME_MAX);
  const msg = clean(body?.msg, MSG_MAX);
  const lang = body?.lang === "pa" ? "pa" : "en";
  if (!name) return json({ error: "name" }, 400);
  if (!msg) return json({ error: "msg" }, 400);

  try {
    const r = db();
    const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
    const rlKey = `hwed:rl:${ip}`;
    const hits = await r.incr(rlKey);
    if (hits === 1) await r.expire(rlKey, RATE_WINDOW_S);
    if (hits > RATE_LIMIT) return json({ error: "rate" }, 429);

    const wish = { id: crypto.randomUUID(), name, msg, lang, t: Date.now() };
    await r.lpush(LIST_KEY, JSON.stringify(wish));
    await r.ltrim(LIST_KEY, 0, MAX_KEEP - 1);
    return json({ ok: true, wish }, 201);
  } catch (err) {
    console.error("POST /api/wishes failed:", err);
    return json({ error: "Could not save your wish" }, 500);
  }
}
