import { getConfiguredPaymentMode } from "@/lib/payment-config";
import { demoPaymentAdapter } from "./demoAdapter";
import { razorpayPaymentAdapter } from "./razorpayAdapter";
import type { PaymentGatewayAdapter, PaymentMode } from "./types";

/**
 * Returns the active payment gateway adapter.
 * Keeps Demo Mode strictly isolated from verified Razorpay links & future server checkout.
 */
export function getPaymentGateway(
  preferredMode: PaymentMode = getConfiguredPaymentMode()
): PaymentGatewayAdapter {
  if (preferredMode === "razorpay" && razorpayPaymentAdapter.isLiveEnabled) {
    return razorpayPaymentAdapter;
  }
  return demoPaymentAdapter;
}
