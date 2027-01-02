import type { PricingPackage } from "@/config/pricing";

export type PaymentMode = "demo" | "razorpay";

export type PaymentStatusState =
  | "idle"
  | "processing"
  | "success"
  | "failed"
  | "cancelled";

export interface CollaborationFormValues {
  fullName: string;
  email: string;
  projectDescription: string;
}

export interface CheckoutSessionRequest {
  pkg: PricingPackage;
  customer: CollaborationFormValues;
  simulateOutcome?: "success" | "failed" | "cancelled";
}

export interface CheckoutResult {
  status: Exclude<PaymentStatusState, "idle" | "processing">;
  mode: PaymentMode;
  isDemo: boolean;
  referenceId: string;
  packageId: PricingPackage["id"];
  packageName: string;
  displayPriceUsd: number;
  chargedCurrency?: "USD" | "INR";
  chargedAmountDisplay?: string;
  message: string;
  timestampIso: string;
}

export interface PaymentGatewayAdapter {
  readonly mode: PaymentMode;
  readonly isLiveEnabled: boolean;
  executeCheckout(request: CheckoutSessionRequest): Promise<CheckoutResult>;
}
