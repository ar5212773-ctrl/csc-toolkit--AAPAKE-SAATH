import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength)
    : "";
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("RESEND_FROM_EMAIL");
  const to = Deno.env.get("ADMIN_NOTIFICATION_EMAIL");
  if (!token) return json({ error: "Valid login required" }, 401);
  if (!supabaseUrl || !anonKey || !serviceRoleKey || !apiKey || !from || !to) {
    return json({ error: "Feedback email server is not configured" }, 503);
  }

  try {
    const raw = await request.text();
    if (raw.length > 4096) return json({ error: "Request is too large" }, 413);
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid JSON request" }, 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ error: "Invalid feedback request" }, 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ error: "Invalid feedback request" }, 400);
    }
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    });
    const { data: userData, error: userError } = await userClient.auth.getUser();
    if (userError || !userData.user) return json({ error: "Invalid session" }, 401);

    const categories = new Set(["suggestion", "problem", "other"]);
    const category = typeof body.category === "string" ? body.category : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!categories.has(category) || message.length < 5 || message.length > 1500) {
      return json({ error: "Choose a feedback type and enter a message between 5 and 1500 characters" }, 400);
    }
    const includeEmail = body.include_account_email === true;
    const user = userData.user;

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await admin.from("feedback_messages")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", hourAgo);
    if (countError) {
      console.error("Could not check feedback rate limit.", countError);
      return json({ error: "Feedback rate limit could not be checked" }, 500);
    }
    if ((count || 0) >= 3) return json({ error: "Feedback limit reached. Try again later." }, 429);

    const replyEmail = includeEmail ? user.email || null : null;
    const accountDetails = includeEmail
      ? `Account name: ${cleanText(user.user_metadata?.name || user.user_metadata?.full_name, 80) || "Unavailable"}\nReply email: ${replyEmail || "Unavailable"}`
      : "Account details: Not shared";
    const emailText = [
      `Category: ${category}`,
      accountDetails,
      "",
      message,
    ].join("\n");
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `CSC Toolkit feedback: ${category}`,
        text: emailText,
      }),
    });
    if (!emailResponse.ok) {
      console.error("Resend rejected feedback email.", await emailResponse.text());
      return json({ error: "Feedback email could not be delivered" }, 502);
    }

    const { error: insertError } = await admin.from("feedback_messages").insert({
      user_id: user.id,
      category,
      message,
      reply_email: replyEmail,
    });
    if (insertError) {
      console.error("Could not store feedback message.", insertError);
      return json({ error: "Email was delivered, but feedback could not be saved" }, 500);
    }
    return json({ status: "submitted" });
  } catch (error) {
    console.error("Feedback request failed.", error);
    return json({ error: error instanceof Error ? error.message : "Feedback request failed" }, 500);
  }
});
