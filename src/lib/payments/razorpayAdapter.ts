import { isPackageCheckoutReady } from "@/lib/payment-config";
import type {
  CheckoutResult,
  CheckoutSessionRequest,
  PaymentGatewayAdapter,
} from "./types";

/**
 * Razorpay Checkout Link Adapter.
 * Only permits redirecting to pre-verified HTTPS package links in payment-config.ts.
 * Link-based redirects transition to `pending_verification` — never `confirmed` client-side.
 */
export const razorpayPaymentAdapter: PaymentGatewayAdapter = {
  mode: "razorpay",
  isLiveEnabled: false,

  async executeCheckout(request: CheckoutSessionRequest): Promise<CheckoutResult> {
    const { pkg } = request;
    const timestampIso = new Date().toISOString();

    if (!isPackageCheckoutReady(pkg) || !pkg.razorpayPaymentUrl) {
      return {
        status: "failed",
        mode: "razorpay",
        isDemo: false,
        referenceId: `PENDING-SETUP-${pkg.id.toUpperCase()}`,
        packageId: pkg.id,
        packageName: pkg.name,
        displayPriceAmount: pkg.priceAmount,
        currency: pkg.currency,
        message:
          pkg.pendingReason ||
          "Payment setup pending: no verified reusable Razorpay link is configured for this package.",
        timestampIso,
      };
    }

    return {
      status: "pending_verification",
      mode: "razorpay",
      isDemo: false,
      referenceId: `RZP-REDIRECT-${pkg.id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
      packageId: pkg.id,
      packageName: pkg.name,
      displayPriceAmount: pkg.priceAmount,
      currency: pkg.currency,
      redirectUrl: pkg.razorpayPaymentUrl,
      message:
        "Redirected to Razorpay-hosted checkout. Automatic server verification is not yet active for standalone Payment Links.",
      timestampIso,
    };
  },
};
