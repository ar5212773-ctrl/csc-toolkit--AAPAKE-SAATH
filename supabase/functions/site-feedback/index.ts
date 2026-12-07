import { createClient } from "jsr:@supabase/supabase-js@2";
const allowedOrigins = new Set([
  "https://csc-toolkit--aapake-saath.ar5212773.workers.dev",
  "https://ar5212773-ctrl.github.io",
]);

function corsHeaders(origin: string) {
  return {
    ...(origin && allowedOrigins.has(origin) ? { "Access-Control-Allow-Origin": origin } : {}),
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}
function originAllowed(origin: string) {
  return !origin || allowedOrigins.has(origin);
}
function json(body: unknown, status = 200, origin = "") {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders(origin), "Content-Type": "application/json" } });
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
Deno.serve(async (request) => {
  const origin = request.headers.get("Origin") || "";
  if (!originAllowed(origin)) return json({ error: "Origin not allowed" }, 403, origin);
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Please log in before sending feedback." }, 401, origin);
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) return json({ error: "Feedback service is not configured." }, 503, origin);
  try {
    const raw = await request.text();
    if (raw.length > 10000) return json({ error: "Feedback request is too large." }, 413, origin);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return json({ error: "Invalid JSON." }, 400, origin); }
    if (!isRecord(body)) return json({ error: "Invalid feedback request." }, 400, origin);
    const category = typeof body.category === "string" ? body.category : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const includeEmail = body.include_account_email === true;
    if (!["suggestion", "problem", "other"].includes(category)) return json({ error: "Choose a valid feedback category." }, 400, origin);
    if (message.length < 5 || message.length > 1500) return json({ error: "Feedback must be between 5 and 1500 characters." }, 400, origin);
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data: userData, error: userError } = await userClient.auth.getUser();
    if (userError || !userData.user) return json({ error: "Your login session is invalid." }, 401, origin);
    const replyEmail = includeEmail ? userData.user.email || null : null;
    const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });
    const { error: insertError } = await admin.from("feedback_messages").insert({
      user_id: userData.user.id, category, message, reply_email: replyEmail,
    });
    if (insertError) {
      console.error("Feedback insert failed.", insertError);
      return json({ error: "Feedback could not be saved. Please try again later." }, 500, origin);
    }
    return json({ ok: true, email_delivered: false }, 200, origin);
  } catch (error) {
    console.error("Feedback request failed.", error);
    return json({ error: "Feedback could not be submitted." }, 500, origin);
  }
});
