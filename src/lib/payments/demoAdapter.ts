import type {
  CheckoutResult,
  CheckoutSessionRequest,
  PaymentGatewayAdapter,
} from "./types";

function generateDemoReference(tierId: string): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DEMO-${tierId.toUpperCase()}-${datePart}-${randomPart}`;
}

/**
 * Phase 1 Demo Payment Simulator.
 * Uses local mock state only — never requests card details, never processes real payments,
 * and never represents simulated outcomes as confirmed Razorpay transactions.
 */
export const demoPaymentAdapter: PaymentGatewayAdapter = {
  mode: "demo",
  isLiveEnabled: false,

  async executeCheckout(request: CheckoutSessionRequest): Promise<CheckoutResult> {
    const { pkg, simulateOutcome = "confirmed" } = request;
    const timestampIso = new Date().toISOString();
    const referenceId = generateDemoReference(pkg.id);

    await new Promise((resolve) => setTimeout(resolve, 850));

    if (simulateOutcome === "cancelled") {
      return {
        status: "cancelled",
        mode: "demo",
        isDemo: true,
        referenceId,
        packageId: pkg.id,
        packageName: pkg.name,
        displayPriceAmount: pkg.priceAmount,
        currency: pkg.currency,
        message:
          "Demo simulation cancelled before completion. No payment was attempted.",
        timestampIso,
      };
    }

    if (simulateOutcome === "failed") {
      return {
        status: "failed",
        mode: "demo",
        isDemo: true,
        referenceId,
        packageId: pkg.id,
        packageName: pkg.name,
        displayPriceAmount: pkg.priceAmount,
        currency: pkg.currency,
        message:
          "Simulated failure state (Demo Mode only). No real funds were touched.",
        timestampIso,
      };
    }

    return {
      status: "confirmed",
      mode: "demo",
      isDemo: true,
      referenceId,
      packageId: pkg.id,
      packageName: pkg.name,
      displayPriceAmount: pkg.priceAmount,
      currency: pkg.currency,
      message:
        "Demo simulation completed locally. This is NOT a real Razorpay transaction or official payment receipt.",
      timestampIso,
    };
  },
};
