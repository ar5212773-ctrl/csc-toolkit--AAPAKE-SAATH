import { createClient } from "jsr:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://csc-toolkit--aapake-saath.ar5212773.workers.dev",
  "https://ar5212773-ctrl.github.io",
]);
const corsHeaders = (origin: string) => ({
  "Access-Control-Allow-Origin": allowedOrigins.has(origin) ? origin : "https://csc-toolkit--aapake-saath.ar5212773.workers.dev",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});
function json(body: unknown, status = 200, origin = "") {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders(origin), "Content-Type": "application/json" } });
}
Deno.serve(async (request) => {
  const origin = request.headers.get("Origin") || "";
  if (request.method === "OPTIONS") {
    if (origin && !allowedOrigins.has(origin)) return new Response("Origin not allowed", { status: 403 });
    return new Response("ok", { headers: corsHeaders(origin) });
  }
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
  if (origin && !allowedOrigins.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!token) return json({ error: "Login required" }, 401, origin);
  if (!supabaseUrl || !anonKey || !serviceRoleKey) return json({ error: "User management server is not configured" }, 503, origin);
  try {
    const userClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { autoRefreshToken: false, persistSession: false } });
    const { data: userData, error: userError } = await userClient.auth.getUser();
    if (userError || !userData.user) return json({ error: "Invalid login session" }, 401, origin);
    if (userData.user.app_metadata?.role !== "owner") return json({ error: "Owner-only access. Permission denied." }, 403, origin);
    const raw = await request.text();
    if (raw.length > 8192) return json({ error: "Request too large" }, 413, origin);
    let body: Record<string, unknown>;
    try { body = JSON.parse(raw); } catch { return json({ error: "Invalid JSON" }, 400, origin); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Invalid request" }, 400, origin);
    const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
    if (body.action === "list") {
      const page = Math.max(1, Math.min(100, Number(body.page) || 1));
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 100 });
      if (error) { console.error("Owner user list failed.", error); return json({ error: "Could not load user list" }, 500, origin); }
      const users = (data.users || []).map((u) => ({ id: u.id, email: u.email || "", name: String(u.user_metadata?.name || u.user_metadata?.full_name || ""), created_at: u.created_at, last_sign_in_at: u.last_sign_in_at || null, confirmed: Boolean(u.email_confirmed_at), is_owner: u.app_metadata?.role === "owner" }));
      return json({ users, page, has_more: users.length === 100 }, 200, origin);
    }
    if (body.action === "invite") {
      const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const name = typeof body.name === "string" ? body.name.trim().replace(/[<>\u0000-\u001f]/g, "").slice(0, 80) : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return json({ error: "Valid email address enter karein." }, 400, origin);
      if (!name) return json({ error: "User ka naam zaroori hai." }, 400, origin);
      if (email === String(userData.user.email || "").toLowerCase()) return json({ error: "Owner apne hi email par invite nahi bhej sakta." }, 400, origin);
      const { data, error } = await admin.auth.admin.inviteUserByEmail(email, { data: { name } });
      if (error) { const duplicate = /already|registered|exists/i.test(error.message || ""); return json({ error: duplicate ? "Is email se account pehle se maujood hai." : "Invitation send nahi ho paya. Supabase email/SMTP settings check karein." }, duplicate ? 409 : 502, origin); }
      return json({ status: "invited", user: { id: data.user.id, email: data.user.email || email, name, confirmed: Boolean(data.user.email_confirmed_at) } }, 201, origin);
    }
    return json({ error: "Unsupported action" }, 400, origin);
  } catch (error) { console.error("Owner user management failed.", error); return json({ error: "User management request failed" }, 500, origin); }
});