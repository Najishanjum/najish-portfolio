export type PricingTierId = "starter" | "builder" | "partner";

export type RazorpayMode = "test" | "live" | "unverified";

export interface PricingPackage {
  id: PricingTierId;
  code: string;
  name: string;
  /** Display amount in package currency */
  priceAmount: number;
  currency: "USD" | "INR";
  billingType: "one-time";
  durationLabel: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  badge?: string;
  featured?: boolean;
  /**
   * Only populate with a verified, reusable Razorpay HTTPS checkout URL
   * matching this exact package's amount, currency, and mode.
   */
  razorpayPaymentUrl: string | null;
  razorpayLinkVerified: boolean;
  razorpayReusableVerified: boolean;
  pendingReason?: string;
}

export interface RazorpayCentralConfig {
  mode: RazorpayMode;
  allowDemoSimulation: boolean;
  packageUrls: Record<PricingTierId, string | null>;
  generalPaymentPage: {
    url: string;
    title: string;
    currency: "INR";
    isFlexibleAmount: boolean;
    mode: RazorpayMode;
    verifiedForFlexiblePayments: boolean;
    note: string;
  };
  hostedButton: {
    buttonId: string;
    scriptSrc: string;
    mode: RazorpayMode;
    mappedPackageId: PricingTierId | null;
    verifiedForCheckout: boolean;
    note: string;
  };
  unassignedTestLinkInspection: {
    url: string;
    resolvedLinkId: string;
    detectedMode: "test";
    detectedCurrency: "INR";
    detectedAmountInr: number;
    reasonExcluded: string;
  };
}

export const RAZORPAY_PAYMENT_CONFIG: RazorpayCentralConfig = {
  // Supplied Payment Link plink_UJRvzqMdHORvOt resolves to /test; Payment Page & Button mode unconfirmed
  mode: "test",
  allowDemoSimulation: true,

  // Unknown or mismatched package URLs MUST stay null until verified in Razorpay Dashboard
  packageUrls: {
    starter: null,
    builder: null,
    partner: null,
  },

  generalPaymentPage: {
    url: "https://rzp.io/rzp/R6kA9aML",
    title: "Najish Portfolio",
    currency: "INR",
    isFlexibleAmount: true,
    mode: "unverified",
    verifiedForFlexiblePayments: true,
    note: "Customer-entered flexible INR amount via Razorpay Payment Page (pages.razorpay.com/pl_UJSNbxrbTA7wkO/view). Confirm Test vs Live status in your Razorpay Dashboard before promoting real transactions.",
  },

  hostedButton: {
    buttonId: "pl_UJSiVuXeKRtJfo",
    scriptSrc: "https://checkout.razorpay.com/v1/payment-button.js",
    mode: "unverified",
    mappedPackageId: null,
    verifiedForCheckout: false,
    note: "Standalone Razorpay Hosted Payment Button (fixed/preconfigured in Razorpay Dashboard — does not dynamically match tier cards). Confirm amount, currency & Test/Live mode in Dashboard.",
  },

  unassignedTestLinkInspection: {
    url: "https://rzp.io/rzp/oScIFZbU",
    resolvedLinkId: "plink_UJRvzqMdHORvOt",
    detectedMode: "test",
    detectedCurrency: "INR",
    detectedAmountInr: 50,
    reasonExcluded:
      "Resolves to Test Mode INR 50 (plink_UJRvzqMdHORvOt/test), which does not match $10 / $50 / $100 USD tiers and is not verified as reusable.",
  },
};

export const PRICING_SECTION_COPY = {
  eyebrow: "[ 08B // COLLABORATE ]",
  tag: "PROPOSED CONSULTATION PACKAGES",
  headlinePrefix: "Collaborate on a ",
  headlineHighlight: "Project.",
  subtitle: "Have an idea worth building? Let's turn it into something real.",
  disclaimer:
    "Proposed consultation & workshop packages. Amounts cover discovery/architecture sessions only and do not promise full project development or automatic project acceptance. Package-specific Razorpay checkout stays disabled until matching reusable links are verified.",
} as const;

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    code: "TIER 01",
    name: "STARTER",
    priceAmount: 10,
    currency: "USD",
    billingType: "one-time",
    durationLabel: "30-min discovery",
    summary:
      "Quick initial alignment call to validate scope, feasibility, and early direction.",
    deliverables: [
      "30-minute discovery call",
      "Project idea feedback",
      "Technical suggestions",
    ],
    ctaLabel: "Start a Conversation",
    razorpayPaymentUrl: RAZORPAY_PAYMENT_CONFIG.packageUrls.starter,
    razorpayLinkVerified: false,
    razorpayReusableVerified: false,
    pendingReason:
      "No verified reusable $10 USD (or disclosed INR equivalent) Razorpay link configured yet.",
  },
  {
    id: "builder",
    code: "TIER 02",
    name: "BUILDER",
    priceAmount: 50,
    currency: "USD",
    billingType: "one-time",
    durationLabel: "60-min strategy",
    summary:
      "Focused architecture deep dive with actionable stack choices and build milestones.",
    deliverables: [
      "60-minute consultation",
      "Architecture and tech stack recommendations",
      "Development roadmap",
    ],
    ctaLabel: "Let's Build",
    badge: "MOST POPULAR",
    featured: true,
    razorpayPaymentUrl: RAZORPAY_PAYMENT_CONFIG.packageUrls.builder,
    razorpayLinkVerified: false,
    razorpayReusableVerified: false,
    pendingReason:
      "No verified reusable $50 USD (or disclosed INR equivalent) Razorpay link configured yet.",
  },
  {
    id: "partner",
    code: "TIER 03",
    name: "PARTNER",
    priceAmount: 100,
    currency: "USD",
    billingType: "one-time",
    durationLabel: "Deep-dive workshop",
    summary:
      "Hands-on technical workshop to blueprint system design, risks, and execution.",
    deliverables: [
      "In-depth project workshop",
      "Architecture and implementation plan",
      "Priority follow-up",
    ],
    ctaLabel: "Collaborate Now",
    razorpayPaymentUrl: RAZORPAY_PAYMENT_CONFIG.packageUrls.partner,
    razorpayLinkVerified: false,
    razorpayReusableVerified: false,
    pendingReason:
      "No verified reusable $100 USD (or disclosed INR equivalent) Razorpay link configured yet.",
  },
];

export function formatPackagePrice(pkg: PricingPackage): string {
  const symbol = pkg.currency === "INR" ? "₹" : "$";
  return `${symbol}${pkg.priceAmount} ${pkg.currency}`;
}

export function isPackageCheckoutReady(pkg: PricingPackage): boolean {
  return Boolean(
    pkg.razorpayPaymentUrl &&
      pkg.razorpayPaymentUrl.startsWith("https://") &&
      pkg.razorpayLinkVerified &&
      pkg.razorpayReusableVerified
  );
}

export function getConfiguredPaymentMode(): "demo" | "razorpay" {
  const mode =
    import.meta.env.NEXT_PUBLIC_PAYMENT_MODE ||
    import.meta.env.VITE_PAYMENT_MODE ||
    "demo";
  return mode === "razorpay" ? "razorpay" : "demo";
}
