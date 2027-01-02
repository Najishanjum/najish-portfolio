import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

/**
 * Future Razorpay Webhook Handler Scaffold (Phase 2).
 * Verifies X-Razorpay-Signature against the raw request body using RAZORPAY_WEBHOOK_SECRET.
 */

async function verifyWebhookSignature(
  rawBody: string,
  secret: string,
  signature: string
): Promise<boolean> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(rawBody));
  const computedHex = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return computedHex.length === signature.length && computedHex === signature;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (Deno.env.get("RAZORPAY_ENABLE_LIVE") !== "true") {
    return new Response(JSON.stringify({ status: "ignored_demo_mode" }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const webhookSecret = Deno.env.get("RAZORPAY_WEBHOOK_SECRET");
  const signature = req.headers.get("x-razorpay-signature");
  if (!webhookSecret || !signature) {
    return new Response(JSON.stringify({ error: "Missing webhook secret or signature" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const rawBody = await req.text();
  const isValid = await verifyWebhookSignature(rawBody, webhookSecret, signature);
  if (!isValid) {
    return new Response(JSON.stringify({ error: "Invalid webhook signature" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const event = JSON.parse(rawBody);
  console.log("Verified Razorpay webhook event:", event?.event);

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
