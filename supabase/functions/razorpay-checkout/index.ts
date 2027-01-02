import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

/**
 * Future Razorpay Server-Side Order Creation & Signature Verification Scaffold (Phase 2).
 * Currently gated behind RAZORPAY_ENABLE_LIVE === "true" and never active in Phase 1 Demo Mode.
 *
 * Security Invariants:
 * - Authoritative server-side price table; client-submitted amounts are ignored.
 * - Verifies international USD capability before creating USD orders; falls back to
 *   explicitly disclosed server-controlled INR amounts if international USD is unavailable.
 * - Payment completion is verified server-side via HMAC-SHA256 signature check.
 */

type PackageId = "starter" | "builder" | "partner";

interface ServerPriceSpec {
  packageName: string;
  usdCents: number;
  inrPaise: number;
}

const AUTHORITATIVE_PRICE_TABLE: Record<PackageId, ServerPriceSpec> = {
  starter: { packageName: "STARTER", usdCents: 1000, inrPaise: 90000 },
  builder: { packageName: "BUILDER", usdCents: 5000, inrPaise: 450000 },
  partner: { packageName: "PARTNER", usdCents: 10000, inrPaise: 900000 },
};

async function verifyHmacSha256Hex(
  payload: string,
  secret: string,
  expectedSignature: string
): Promise<boolean> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  const computedHex = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return computedHex.length === expectedSignature.length && computedHex === expectedSignature;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const liveEnabled = Deno.env.get("RAZORPAY_ENABLE_LIVE") === "true";
  if (!liveEnabled) {
    return new Response(
      JSON.stringify({
        error: "Live Razorpay checkout is disabled in Phase 1 (Demo Mode active).",
      }),
      {
        status: 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  try {
    const body = await req.json();
    const action = body?.action as string | undefined;

    const keyId = Deno.env.get("RAZORPAY_KEY_ID");
    const keySecret = Deno.env.get("RAZORPAY_KEY_SECRET");
    if (!keyId || !keySecret) {
      return new Response(
        JSON.stringify({ error: "Payment gateway credentials not configured on server." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (action === "create-order") {
      const packageId = body?.packageId as PackageId;
      const spec = AUTHORITATIVE_PRICE_TABLE[packageId];
      if (!spec) {
        return new Response(JSON.stringify({ error: "Unknown packageId" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Check server-configured currency eligibility: international USD vs INR fallback
      const internationalUsdEnabled = Deno.env.get("RAZORPAY_USD_ENABLED") === "true";
      const currency = internationalUsdEnabled ? "USD" : "INR";
      const amount = internationalUsdEnabled ? spec.usdCents : spec.inrPaise;

      const authHeader = "Basic " + btoa(`${keyId}:${keySecret}`);
      const orderResp = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          currency,
          receipt: `na_${packageId}_${Date.now()}`,
          notes: {
            packageId,
            packageName: spec.packageName,
          },
        }),
      });

      const orderData = await orderResp.json();
      if (!orderResp.ok) {
        return new Response(JSON.stringify({ error: "Failed to create Razorpay order" }), {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(
        JSON.stringify({
          orderId: orderData.id,
          amount,
          currency,
          disclosedInrCharge: !internationalUsdEnabled,
          keyId,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (action === "verify-payment") {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body ?? {};
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return new Response(JSON.stringify({ error: "Missing verification parameters" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const valid = await verifyHmacSha256Hex(
        `${razorpay_order_id}|${razorpay_payment_id}`,
        keySecret,
        String(razorpay_signature)
      );

      if (!valid) {
        return new Response(JSON.stringify({ verified: false, error: "Invalid signature" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(
        JSON.stringify({ verified: true, paymentId: razorpay_payment_id }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ error: "Unsupported action" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("razorpay-checkout error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
