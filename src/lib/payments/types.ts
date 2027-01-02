import type { PricingPackage } from "@/lib/payment-config";

export type PaymentMode = "demo" | "razorpay";

export type PaymentStatusState =
  | "ready"
  | "processing"
  | "redirecting"
  | "pending_verification"
  | "confirmed"
  | "failed"
  | "cancelled";

export interface CollaborationFormValues {
  fullName: string;
  email: string;
  projectName: string;
  projectDescription: string;
  projectTimeline: string;
}

export interface CheckoutSessionRequest {
  pkg: PricingPackage;
  customer: CollaborationFormValues;
  simulateOutcome?: "confirmed" | "failed" | "cancelled";
}

export interface CheckoutResult {
  status: Exclude<PaymentStatusState, "ready" | "processing">;
  mode: PaymentMode;
  isDemo: boolean;
  referenceId: string;
  packageId: PricingPackage["id"];
  packageName: string;
  displayPriceAmount: number;
  currency: PricingPackage["currency"];
  redirectUrl?: string;
  message: string;
  timestampIso: string;
}

export interface PaymentGatewayAdapter {
  readonly mode: PaymentMode;
  readonly isLiveEnabled: boolean;
  executeCheckout(request: CheckoutSessionRequest): Promise<CheckoutResult>;
}
