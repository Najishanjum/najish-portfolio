import { getConfiguredPaymentMode } from "@/config/pricing";
import { demoPaymentAdapter } from "./demoAdapter";
import { razorpayPaymentAdapter } from "./razorpayAdapter";
import type { PaymentGatewayAdapter, PaymentMode } from "./types";

/**
 * Returns the active payment gateway adapter.
 * Defaults to Demo Mode in Phase 1; keeps Razorpay isolated behind a clean adapter boundary.
 */
export function getPaymentGateway(
  preferredMode: PaymentMode = getConfiguredPaymentMode()
): PaymentGatewayAdapter {
  if (preferredMode === "razorpay" && razorpayPaymentAdapter.isLiveEnabled) {
    return razorpayPaymentAdapter;
  }
  return demoPaymentAdapter;
}
