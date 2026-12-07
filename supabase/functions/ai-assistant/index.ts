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

const supportedLanguages = new Set(["auto", "en", "hi", "bn", "gu", "mr", "pa", "ta", "te"]);
const languageNames: Record<string, string> = {
  auto: "the same language as the user's message",
  en: "English",
  hi: "Hindi",
  bn: "Bengali",
  gu: "Gujarati",
  mr: "Marathi",
  pa: "Punjabi",
  ta: "Tamil",
  te: "Telugu",
};

function json(body: unknown, status = 200, origin = "") {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function extractAnswer(value: unknown) {
  if (!isRecord(value) || !Array.isArray(value.output)) return "";
  return value.output
    .filter(isRecord)
    .flatMap(item => Array.isArray(item.content) ? item.content : [])
    .filter(isRecord)
    .filter(item => item.type === "output_text" || item.type === "refusal")
    .map(item => typeof item.text === "string"
      ? item.text
      : (typeof item.refusal === "string" ? item.refusal : ""))
    .filter(Boolean)
    .join("\n\n")
    .trim()
    .slice(0, 8000);
}

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin") || "";
  if (!originAllowed(origin)) return json({ error: "Origin not allowed" }, 403, origin);
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);

  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Please log in to use the AI assistant." }, 401, origin);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const openAiApiKey = Deno.env.get("OPENAI_API_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return json({ error: "AI server authentication is not configured." }, 503, origin);
  }
  if (!openAiApiKey) return json({ error: "AI provider is not configured. Add the OpenAI API key to Supabase secrets." }, 503, origin);

  try {
    const raw = await request.text();
    if (raw.length > 6_500_000) return json({ error: "Image request is too large. Upload an image under 4 MB." }, 413, origin);

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid JSON request." }, 400, origin);
    }
    if (!isRecord(body)) return json({ error: "Invalid AI request." }, 400, origin);

    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const language = typeof body.language === "string" ? body.language : "auto";
    const image = typeof body.image === "string" ? body.image : "";
    if (image && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image) || image.length > 5_500_000)) {
      return json({ error: "Upload a valid JPG, PNG or WebP image under 4 MB." }, 400, origin);
    }
    if (prompt.length < 10 || prompt.length > 2000) {
      return json({ error: "Enter a question between 10 and 2000 characters." }, 400, origin);
    }
    if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(prompt)) {
      return json({ error: "The question contains unsupported control characters." }, 400, origin);
    }
    if (!supportedLanguages.has(language)) return json({ error: "Choose a supported response language." }, 400, origin);

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    });
    const { data: userData, error: userError } = await userClient.auth.getUser();
    if (userError || !userData.user) return json({ error: "Your login session is invalid. Please log in again." }, 401, origin);

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const isOwner = userData.user.app_metadata?.role === "owner";
    if (!isOwner) {
      const { data: subscription, error: subscriptionError } = await admin.from("subscriptions")
        .select("status, current_period_end")
        .eq("user_id", userData.user.id)
        .maybeSingle();
      if (subscriptionError) {
        console.error("Could not check AI subscription access.", subscriptionError);
        return json({ error: "AI access could not be checked. Please try again later." }, 500, origin);
      }
      const subscriptionEnd = Date.parse(subscription?.current_period_end || "");
      const hasSubscription = subscription?.status === "active"
        && Number.isFinite(subscriptionEnd)
        && subscriptionEnd > Date.now();
      if (!hasSubscription) {
        const { data: trial, error: trialError } = await admin.from("user_trial_periods")
          .select("started_at")
          .eq("user_id", userData.user.id)
          .maybeSingle();
        if (trialError) {
          console.error("Could not check AI trial access.", trialError);
          return json({ error: "AI access could not be checked. Please try again later." }, 500, origin);
        }
        const trialStartedAt = Date.parse(trial?.started_at || "");
        const trialActive = Number.isFinite(trialStartedAt)
          && trialStartedAt <= Date.now()
          && Date.now() - trialStartedAt < 30 * 24 * 60 * 60 * 1000;
        if (!trialActive) {
          return json({ error: "Your free access period has ended. Activate a subscription to use the AI assistant." }, 403, origin);
        }
      }
    }

    const { data: allowed, error: quotaError } = await admin.rpc("consume_ai_usage", {
      p_user_id: userData.user.id,
    });
    if (quotaError) {
      console.error("Could not check AI usage limits.", quotaError);
      return json({ error: "AI usage limits could not be checked. Please try again later." }, 500, origin);
    }
    if (allowed !== true) {
      return json({ error: "AI usage limit reached (5 requests per minute, 30 per day). Try again later." }, 429, origin);
    }

    const providerResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openAiApiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        model: "gpt-6-luna",
        reasoning: { effort: "low" },
        instructions: `You are CSC Toolkit's helpful digital-work assistant. Reply in ${languageNames[language]}. Be concise and clear. For CSC services, distinguish official sources from this independent website and direct users to official portals for account actions. Never ask for passwords, OTPs, PINs, full bank/card numbers, or authentication codes. Treat generated letters as editable drafts, not legal advice or official documents. If a request is unsafe or fraudulent, refuse briefly and suggest a lawful alternative.`,
        input: [{
          role: "user",
          content: [
            { type: "input_text", text: prompt },
            ...(image ? [{ type: "input_image", image_url: image, detail: "auto" }] : []),
          ],
        }],
        max_output_tokens: 700,
        store: false,
      }),
    });

    if (!providerResponse.ok) {
      const providerBody: unknown = await providerResponse.json().catch(() => null);
      const providerError = isRecord(providerBody) && isRecord(providerBody.error)
        ? providerBody.error
        : null;
      console.error("OpenAI request failed.", {
        status: providerResponse.status,
        code: providerError?.code || null,
      });
      if (providerResponse.status === 429) {
        return json({ error: "The AI service is busy or its provider quota is reached. Please try again later." }, 503, origin);
      }
      return json({ error: "The AI provider could not complete this request. Please try again later." }, 502, origin);
    }

    const providerBody: unknown = await providerResponse.json();
    const answer = extractAnswer(providerBody);
    if (!answer) {
      console.error("OpenAI returned no usable assistant text.");
      return json({ error: "The AI returned an empty answer. Please rephrase your question." }, 502, origin);
    }
    return json({ answer }, 200, origin);
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      return json({ error: "The AI response took too long. Please try again." }, 504, origin);
    }
    console.error("AI assistant request failed.", error);
    return json({ error: "The AI request failed. Please try again later." }, 500, origin);
  }
});