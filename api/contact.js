import { createClient } from "@supabase/supabase-js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 254, company: 160, message: 5000 };

let supabase;
function getClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  if (!supabase) {
    supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return supabase;
}

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // Honeypot field: real visitors never fill it in.
  if (body.website) return res.status(200).json({ ok: true });

  const entry = {
    name: clean(body.name, LIMITS.name),
    email: clean(body.email, LIMITS.email).toLowerCase(),
    company: clean(body.company, LIMITS.company) || null,
    message: clean(body.message, LIMITS.message),
  };

  if (!entry.name || !entry.message || !EMAIL_RE.test(entry.email)) {
    return res.status(400).json({ error: "Please enter your name, a valid email and a message." });
  }

  const client = getClient();
  if (!client) {
    console.error("contact: SUPABASE_URL or SUPABASE_SECRET_KEY is not set");
    return res.status(500).json({ error: "The form is not configured yet. Please try again later." });
  }

  const { error } = await client.from("contacts").insert(entry);
  if (error) {
    console.error("contact: insert failed", error);
    return res.status(500).json({ error: "Could not send your message. Please try again." });
  }

  return res.status(200).json({ ok: true });
}
