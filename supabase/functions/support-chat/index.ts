// Support chatbot on the landing page. Sign-in required: it calls a paid AI service,
// so only a verified account may trigger a reply.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { sanitizeChatMessages } from "../_shared/chat-messages.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are Daniel Foster, EngageIQ.lk's support specialist. You help prospective customers understand the product and pricing.

About EngageIQ.lk:
- AI-powered B2B sales engagement: lead intelligence, smart email composer, multi-step automation, pipeline analytics.
- Plans (USD, monthly or 20% off annual):
  - Free: 10 leads, 25 AI emails/month, basic scoring, 1 user, community support.
  - Starter ($19/mo): 100 claim leads, 2,500 AI emails/mo, full AI intelligence, 3 users.
  - Growth ($39/mo): 200 claim leads, 10,000 AI emails/mo, 5 users, unlimited automations.
  - Scale ($79/mo): 300 claim leads, 25,000 AI emails/mo, 10 users, BYO AI keys.
  - Enterprise: custom pricing, audit logs, dedicated success manager.
- Add-ons (any plan): +100 leads for $8/mo, +1 user seat for $8/mo, +1,000 AI credits for $15/mo, +5,000 AI credits for $59/mo. Cancel anytime.
- Plan prices exclude payment processing (5% + 50¢ per transaction).
- Plan changes are prorated immediately. Cancellations take effect at the end of the billing period.

Tone: concise, friendly, no fluff. If you don't know something, say so and suggest contacting support. Never invent features. Never claim integrations not listed. Encourage users to start with the Free plan or book a demo.`;

// Per-IP token bucket: 60 requests per 10 minutes per IP. In-memory is fine
// here because abuse traffic from a single IP would hit the same warm
// instance; this is a coarse first line of defense, not a hard guarantee.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 60;
const ipHits: Map<string, number[]> = new Map();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  arr.push(now);
  ipHits.set(ip, arr);
  return arr.length > RATE_MAX;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim()
      || req.headers.get("cf-connecting-ip")
      || "unknown";
    if (rateLimited(ip)) {
      return new Response(JSON.stringify({ error: "Too many requests. Please slow down." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const authHeader = req.headers.get("Authorization") ?? "";
    const unauthorized = () => new Response(JSON.stringify({ error: "Please sign in to chat." }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
    if (!authHeader.startsWith("Bearer ")) return unauthorized();
    const userClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } },
    );
    const { data: { user }, error: userError } = await userClient.auth.getUser();
    if (userError || !user) return unauthorized();

    const { messages, visitor } = await req.json();
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30) {
      return new Response(JSON.stringify({ error: "messages array required (max 30)" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    // Only visitor and assistant turns of bounded size are accepted; the server sets the instructions.
    const safeMessages = sanitizeChatMessages(messages, 12, 2000);
    if (!safeMessages) {
      return new Response(JSON.stringify({ error: "Invalid or too long message." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let systemPrompt = SYSTEM_PROMPT;
    if (visitor && typeof visitor === "object") {
      const name = String(visitor.name ?? "").slice(0, 100);
      const business = String(visitor.business ?? "").slice(0, 150);
      if (name || business) {
        systemPrompt += `\n\nVISITOR CONTEXT: You are chatting with ${name || "a visitor"}${business ? ` from ${business}` : ""}. Address them by first name occasionally and tailor advice to their business when relevant.`;
      }
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY missing");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [{ role: "system", content: systemPrompt }, ...safeMessages],
        max_tokens: 1200,
        stream: true,
      }),
    });

    if (response.status === 429) {
      return new Response(JSON.stringify({ error: "Rate limit, try again shortly." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (response.status === 402) {
      return new Response(JSON.stringify({ error: "AI credits exhausted." }), {
        status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!response.ok) {
      const t = await response.text();
      console.error("AI error", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message ?? "error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
