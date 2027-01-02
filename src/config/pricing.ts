export type PricingTierId = "starter" | "builder" | "partner";

export interface PricingPackage {
  id: PricingTierId;
  code: string;
  name: string;
  priceUsd: number;
  billingType: "one-time";
  durationLabel: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  badge?: string;
  featured?: boolean;
}

export const PRICING_SECTION_COPY = {
  eyebrow: "[ 08B // COLLABORATE ]",
  tag: "PROPOSED CONSULTATION PACKAGES",
  headlinePrefix: "Collaborate on a ",
  headlineHighlight: "Project.",
  subtitle: "Have an idea worth building? Let's turn it into something real.",
  disclaimer:
    "Proposed consultation & workshop packages. Amounts cover discovery/architecture sessions only and do not guarantee full project development or automatic project acceptance.",
} as const;

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    code: "TIER 01",
    name: "STARTER",
    priceUsd: 1,
    billingType: "one-time",
    durationLabel: "30-min discovery",
    summary: "Quick initial alignment call to validate scope, feasibility, and early direction.",
    deliverables: [
      "30-minute discovery call",
      "Project idea feedback",
      "Technical suggestions",
    ],
    ctaLabel: "Start a Conversation",
  },
  {
    id: "builder",
    code: "TIER 02",
    name: "BUILDER",
    priceUsd: 50,
    billingType: "one-time",
    durationLabel: "60-min strategy",
    summary: "Focused architecture deep dive with actionable stack choices and build milestones.",
    deliverables: [
      "60-minute consultation",
      "Architecture and tech stack recommendations",
      "Development roadmap",
    ],
    ctaLabel: "Let's Build",
    badge: "MOST POPULAR",
    featured: true,
  },
  {
    id: "partner",
    code: "TIER 03",
    name: "PARTNER",
    priceUsd: 100,
    billingType: "one-time",
    durationLabel: "Deep-dive workshop",
    summary: "Hands-on technical workshop to blueprint system design, risks, and execution.",
    deliverables: [
      "In-depth project workshop",
      "Architecture and implementation plan",
      "Priority follow-up",
    ],
    ctaLabel: "Collaborate Now",
  },
];

/**
 * Resolve the configured payment mode.
 * Phase 1 enforces "demo" mode until server-side Razorpay verification is explicitly enabled.
 */
export function getConfiguredPaymentMode(): "demo" | "razorpay" {
  const mode =
    import.meta.env.NEXT_PUBLIC_PAYMENT_MODE ||
    import.meta.env.VITE_PAYMENT_MODE ||
    "demo";
  return mode === "razorpay" ? "razorpay" : "demo";
}
