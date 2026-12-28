// MotionForge worker: Pro claim intake, unlock-code check, owner admin.
// Pro prompt texts live ONLY in KV (key "pro:prompts"), never in the public repo.
// Claims and unlock codes are stored in KV (MF_KV). Activation is manual.
const METHODS = ["binance-usdt", "bkash", "nagad", "rocket", "upay", "payoneer"];

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
function clean(v, max) {
  return String(v == null ? "" : v).trim().slice(0, max);
}
function isAdmin(request, env) {
  const key = request.headers.get("x-admin-key") || "";
  if (!env.ADMIN_KEY || key.length !== env.ADMIN_KEY.length) return false;
  let diff = 0;
  for (let i = 0; i < key.length; i++) diff |= key.charCodeAt(i) ^ env.ADMIN_KEY.charCodeAt(i);
  return diff === 0;
}

async function rateLimit(kv, bucket, request, max) {
  // Per-IP daily cap (KV, best-effort). IP comes from Cloudflare, never stored raw in claims.
  if (!kv) return false;
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const day = new Date().toISOString().slice(0, 10);
  const key = `rl:${bucket}:${day}:${ip}`;
  const count = parseInt((await kv.get(key)) || "0", 10);
  if (count >= max) return true;
  await kv.put(key, String(count + 1), { expirationTtl: 90000 });
  return false;
}

async function handleClaim(request, env) {
  if (request.headers.get("x-mf") !== "1") return json({ error: "Bad request." }, 400);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
  if (clean(body.website, 50)) return json({ message: "Claim received." }); // honeypot
  const name = clean(body.name, 80);
  const email = clean(body.email, 120).toLowerCase();
  const method = clean(body.method, 30);
  const reference = clean(body.reference, 160);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !reference || !METHODS.includes(method)) {
    return json({ error: "Please fill in your name, a valid email, payment method and transaction ID." }, 400);
  }
  if (!env.MF_KV) return json({ error: "Claim storage is not ready yet. Please email us your payment details instead." }, 503);

  if (await rateLimit(env.MF_KV, "claim", request, 10)) {
    return json({ error: "Too many claims from this connection today. Please email us instead." }, 429);
  }
  const day = new Date().toISOString().slice(0, 10);
  const rateKey = `rate:${day}:${email}`;
  const count = parseInt((await env.MF_KV.get(rateKey)) || "0", 10);
  if (count >= 5) return json({ error: "Too many claims from this email today. Please email us instead." }, 429);
  await env.MF_KV.put(rateKey, String(count + 1), { expirationTtl: 90000 });

  const id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  const claim = { id, name, email, method, reference, status: "pending", createdAt: new Date().toISOString() };
  await env.MF_KV.put(`claim:${id}`, JSON.stringify(claim));
  return json({
    message: "Claim received ✓ We will check your payment manually and email your MotionForge Pro unlock code — usually within 24 hours. Watch your inbox.",
    id,
  });
}

async function handleUnlock(request, env) {
  if (request.headers.get("x-mf") !== "1") return json({ error: "Bad request." }, 400);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
  const code = clean(body.code, 64).toUpperCase();
  if (!code) return json({ error: "Enter your unlock code." }, 400);
  if (!env.MF_KV) return json({ error: "Unlock is not ready yet. Please email us." }, 503);
  if (await rateLimit(env.MF_KV, "unlock", request, 30)) {
    return json({ error: "Too many unlock attempts today. Please email us for help." }, 429);
  }
  const record = await env.MF_KV.get(`code:${code}`);
  if (!record) return json({ error: "That code did not work. Check it and try again, or email us for help." }, 403);
  const prompts = await env.MF_KV.get("pro:prompts");
  if (!prompts) return json({ error: "Pro library is being updated. Please try again shortly." }, 503);
  return json({ prompts: JSON.parse(prompts) });
}

async function handleAdminClaims(request, env) {
  if (await rateLimit(env.MF_KV, "admin", request, 60)) return json({ error: "Too many attempts. Try again later." }, 429);
  if (!isAdmin(request, env)) return json({ error: "Wrong admin key." }, 403);
  if (!env.MF_KV) return json({ error: "KV not bound." }, 503);
  const list = await env.MF_KV.list({ prefix: "claim:", limit: 100 });
  const claims = [];
  for (const k of list.keys) {
    const v = await env.MF_KV.get(k.name);
    if (v) claims.push(JSON.parse(v));
  }
  claims.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return json({ claims });
}

async function handleAdminCodes(request, env) {
  if (await rateLimit(env.MF_KV, "admin", request, 60)) return json({ error: "Too many attempts. Try again later." }, 429);
  if (!isAdmin(request, env)) return json({ error: "Wrong admin key." }, 403);
  if (!env.MF_KV) return json({ error: "KV not bound." }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
  const email = clean(body.email, 120).toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: "Enter the buyer email." }, 400);
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const part = () => Array.from(crypto.getRandomValues(new Uint8Array(4)))
    .map((n) => alphabet[n % alphabet.length]).join("");
  const code = `MF-${part()}-${part()}`;
  await env.MF_KV.put(`code:${code}`, JSON.stringify({ email, createdAt: new Date().toISOString() }));
  return json({ code, email });
}

async function handleAdminPrompts(request, env) {
  if (await rateLimit(env.MF_KV, "admin", request, 60)) return json({ error: "Too many attempts. Try again later." }, 429);
  if (!isAdmin(request, env)) return json({ error: "Wrong admin key." }, 403);
  if (!env.MF_KV) return json({ error: "KV not bound." }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
  const prompts = body && body.prompts;
  if (!prompts || typeof prompts !== "object" || Array.isArray(prompts)) {
    return json({ error: "Send {prompts: {id: text}}." }, 400);
  }
  const entries = Object.entries(prompts);
  if (!entries.length || entries.some(([, v]) => typeof v !== "string" || v.length < 200)) {
    return json({ error: "Every prompt must be a full text of 200+ characters." }, 400);
  }
  await env.MF_KV.put("pro:prompts", JSON.stringify(prompts));
  return json({ stored: entries.length });
}

const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "content-security-policy":
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; font-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/claim" && request.method === "POST") return handleClaim(request, env);
    if (url.pathname === "/api/unlock" && request.method === "POST") return handleUnlock(request, env);
    if (url.pathname === "/api/admin/claims" && request.method === "GET") return handleAdminClaims(request, env);
    if (url.pathname === "/api/admin/codes" && request.method === "POST") return handleAdminCodes(request, env);
    if (url.pathname === "/api/admin/prompts" && request.method === "POST") return handleAdminPrompts(request, env);
    if (url.pathname.startsWith("/api/")) return json({ error: "Not found." }, 404);
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) out.headers.set(k, v);
    return out;
  },
};
