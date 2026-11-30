import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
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

function getDisplayName(user: { user_metadata?: Record<string, unknown> }) {
  const metadata = user.user_metadata || {};
  const name = cleanText(metadata.name || metadata.full_name, 80);
  return name && !name.includes("@") ? name : "CSC Toolkit user";
}

function getClients(token?: string) {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) return null;
  const userClient = token
    ? createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    })
    : null;
  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return { userClient, admin };
}

async function getAuthenticatedUser(request: Request, clients: NonNullable<ReturnType<typeof getClients>>) {
  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token || !clients.userClient) return null;
  const { data, error } = await clients.userClient.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const clients = getClients(request.method === "POST"
    ? request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "")
    : undefined);
  if (!clients) return json({ error: "Activity server configuration missing" }, 500);

  if (request.method === "GET") {
    const url = new URL(request.url);
    const after = Number(url.searchParams.get("after"));
    const isInitial = url.searchParams.get("initial") === "1";
    if (!isInitial && (!Number.isSafeInteger(after) || after < 0)) {
      return json({ error: "Invalid activity cursor" }, 400);
    }

    const recentCutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
    let query = clients.admin.from("site_activity_events")
      .select("id, display_name, tool_name, created_at")
      .eq("public_visible", true)
      .gte("created_at", recentCutoff)
      .order("id", { ascending: !isInitial })
      .limit(8);
    if (!isInitial && after > 0) query = query.gt("id", after);
    const { data, error } = await query;
    if (error) {
      console.error("Could not load public activity updates.", error);
      return json({ error: "Activity feed is unavailable" }, 500);
    }

    const events = (data || []).map(event => ({
      id: event.id,
      display_name: event.display_name,
      tool_name: event.tool_name,
      created_at: event.created_at,
    }));
    if (isInitial) events.reverse();
    const cursor = events.length
      ? Number(events[events.length - 1].id)
      : (isInitial ? 0 : after);
    return json({ events, cursor });
  }

  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const user = await getAuthenticatedUser(request, clients);
  if (!user) return json({ error: "Valid login required" }, 401);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 4096) return json({ error: "Request is too large" }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Invalid JSON request" }, 400);
  }

  if (body.event_type === "consent_update") {
    if (typeof body.public_display !== "boolean") {
      return json({ error: "Invalid sharing preferences" }, 400);
    }

    const { error: consentError } = await clients.admin.rpc("save_user_activity_consent", {
      p_user_id: user.id,
      p_share_account_email: false,
      p_public_display: body.public_display,
      p_consent_version: "v2",
    });
    if (consentError) {
      console.error("Could not save activity consent.", consentError);
      return json({ error: "Sharing preferences could not be saved" }, 500);
    }
    return json({ status: "saved" });
  }

  if (body.event_type !== "tool_use") return json({ error: "Unsupported activity event" }, 400);
  const toolId = cleanText(body.tool_id, 80);
  const toolName = cleanText(body.tool_name, 80);
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(toolId)
    || !/^[\p{L}\p{N} &()+×./-]{1,80}$/u.test(toolName)
    || toolName.includes("@")) {
    return json({ error: "A valid tool ID and name are required" }, 400);
  }

  const { data: consent, error: consentError } = await clients.admin.from("user_activity_consents")
    .select("public_display")
    .eq("user_id", user.id)
    .maybeSingle();
  if (consentError) {
    console.error("Could not verify activity consent.", consentError);
    return json({ error: "Could not verify sharing preferences" }, 500);
  }
  if (!consent?.public_display) {
    return json({ error: "Activity sharing has not been enabled" }, 403);
  }

  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count, error: countError } = await clients.admin.from("site_activity_events")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("created_at", hourAgo);
  if (countError) {
    console.error("Could not check activity rate limit.", countError);
    return json({ error: "Activity rate limit could not be checked" }, 500);
  }
  if ((count || 0) >= 20) return json({ error: "Activity sharing limit reached. Try again later." }, 429);

  const displayName = getDisplayName(user);
  const { error: insertError } = await clients.admin.from("site_activity_events").insert({
    user_id: user.id,
    display_name: displayName,
    tool_name: toolName,
    public_visible: consent.public_display,
  });
  if (insertError) {
    console.error("Could not record tool activity.", insertError);
    return json({ error: "Tool activity could not be recorded" }, 500);
  }

  return json({ status: "recorded" });
});
