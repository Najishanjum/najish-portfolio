import type {
  CheckoutResult,
  CheckoutSessionRequest,
  PaymentGatewayAdapter,
} from "./types";

/**
 * Future Razorpay Client Adapter (Phase 2 — Inactive in Phase 1).
 *
 * Security invariants enforced before live activation:
 * 1. Never accept or trust client-supplied prices; server looks up packageId in an authoritative price table.
 * 2. Never embed Razorpay secret keys in frontend bundles.
 * 3. Verify merchant account international USD eligibility; if charging INR instead of USD,
 *    the server must return the authoritative INR order amount and disclose it explicitly before checkout.
 * 4. Confirm payment completion strictly on the server via HMAC-SHA256 signature verification and webhooks.
 */
export const razorpayPaymentAdapter: PaymentGatewayAdapter = {
  mode: "razorpay",
  isLiveEnabled: false,

  async executeCheckout(request: CheckoutSessionRequest): Promise<CheckoutResult> {
    const { pkg } = request;
    return {
      status: "failed",
      mode: "razorpay",
      isDemo: false,
      referenceId: `UNAVAILABLE-${pkg.id.toUpperCase()}`,
      packageId: pkg.id,
      packageName: pkg.name,
      displayPriceUsd: pkg.priceUsd,
      message:
        "Live Razorpay checkout is disabled in Phase 1. Set NEXT_PUBLIC_PAYMENT_MODE=demo to test the simulation flow.",
      timestampIso: new Date().toISOString(),
    };
  },
};
