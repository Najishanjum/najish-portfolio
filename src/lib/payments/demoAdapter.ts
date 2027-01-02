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
 * Phase 1 Demo Payment Adapter.
 * Uses local mock state only — never requests card details, never charges real money,
 * and never transmits real payment credentials or official receipts.
 */
export const demoPaymentAdapter: PaymentGatewayAdapter = {
  mode: "demo",
  isLiveEnabled: false,

  async executeCheckout(request: CheckoutSessionRequest): Promise<CheckoutResult> {
    const { pkg, simulateOutcome = "success" } = request;
    const timestampIso = new Date().toISOString();
    const referenceId = generateDemoReference(pkg.id);

    // Simulated async gateway latency
    await new Promise((resolve) => setTimeout(resolve, 950));

    if (simulateOutcome === "cancelled") {
      return {
        status: "cancelled",
        mode: "demo",
        isDemo: true,
        referenceId,
        packageId: pkg.id,
        packageName: pkg.name,
        displayPriceUsd: pkg.priceUsd,
        message:
          "Demo session was cancelled before completion. No payment was attempted.",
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
        displayPriceUsd: pkg.priceUsd,
        message:
          "Simulated payment failure (Demo Test State). You can retry or cancel safely.",
        timestampIso,
      };
    }

    return {
      status: "success",
      mode: "demo",
      isDemo: true,
      referenceId,
      packageId: pkg.id,
      packageName: pkg.name,
      displayPriceUsd: pkg.priceUsd,
      message:
        "Demo simulation completed. No real payment was processed and no official payment receipt was issued.",
      timestampIso,
    };
  },
};
