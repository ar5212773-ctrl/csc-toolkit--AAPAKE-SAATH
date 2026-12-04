import { createClient } from "jsr:@supabase/supabase-js@2";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Please log in before sending feedback." }, 401);
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) return json({ error: "Feedback service is not configured." }, 503);
  try {
    const raw = await request.text();
    if (raw.length > 10000) return json({ error: "Feedback request is too large." }, 413);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return json({ error: "Invalid JSON." }, 400); }
    if (!isRecord(body)) return json({ error: "Invalid feedback request." }, 400);
    const category = typeof body.category === "string" ? body.category : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const includeEmail = body.include_account_email === true;
    if (!["suggestion", "problem", "other"].includes(category)) return json({ error: "Choose a valid feedback category." }, 400);
    if (message.length < 5 || message.length > 1500) return json({ error: "Feedback must be between 5 and 1500 characters." }, 400);
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data: userData, error: userError } = await userClient.auth.getUser();
    if (userError || !userData.user) return json({ error: "Your login session is invalid." }, 401);
    const replyEmail = includeEmail ? userData.user.email || null : null;
    const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });
    const { error: insertError } = await admin.from("feedback_messages").insert({
      user_id: userData.user.id, category, message, reply_email: replyEmail,
    });
    if (insertError) {
      console.error("Feedback insert failed.", insertError);
      return json({ error: "Feedback could not be saved. Please try again later." }, 500);
    }
    return json({ ok: true, email_delivered: false });
  } catch (error) {
    console.error("Feedback request failed.", error);
    return json({ error: "Feedback could not be submitted." }, 500);
  }
});
