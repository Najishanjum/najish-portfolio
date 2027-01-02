import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Info, ShieldCheck } from "lucide-react";
import {
  PRICING_PACKAGES,
  PRICING_SECTION_COPY,
  RAZORPAY_PAYMENT_CONFIG,
  type PricingPackage,
} from "@/lib/payment-config";
import { PricingCard } from "@/components/PricingCard";
import { CollaborationModal } from "@/components/CollaborationModal";
import { RazorpayPaymentButton } from "@/components/RazorpayPaymentButton";
import { useTheme } from "@/context/ThemeContext";

export const PricingSection = () => {
  const { isLight } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [selectedPkg, setSelectedPkg] = useState<PricingPackage | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { generalPaymentPage, hostedButton, unassignedTestLinkInspection } =
    RAZORPAY_PAYMENT_CONFIG;

  const handleSelectPackage = (pkg: PricingPackage) => {
    setSelectedPkg(pkg);
    setModalOpen(true);
  };

  return (
    <section
      id="collaborate-pricing"
      aria-label="Collaborate on a Project"
      className={`relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t overflow-hidden ${
        isLight
          ? "border-[#E5E5E5] text-[#111111]"
          : "border-[#252830] text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Eyebrow Row */}
        <div
          className={`flex items-center justify-between pb-6 border-b mb-12 sm:mb-14 ${
            isLight ? "border-[#E5E5E5]" : "border-[#252830]"
          }`}
        >
          <span className="editorial-eyebrow">
            {PRICING_SECTION_COPY.eyebrow}
          </span>
          <span
            className={`font-mono text-xs uppercase tracking-widest hidden sm:inline-block ${
              isLight ? "text-[#777777]" : "text-[#9A9CA3]"
            }`}
          >
            {PRICING_SECTION_COPY.tag}
          </span>
        </div>

        {/* Open Transparent Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <h2
              className={`editorial-section-title ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              <span>{PRICING_SECTION_COPY.headlinePrefix}</span>
              <span
                className={`italic font-normal ${
                  isLight ? "text-[#9A7209]" : "text-[#E5C158]"
                }`}
              >
                {PRICING_SECTION_COPY.headlineHighlight}
              </span>
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg font-sans max-w-xl ${
                isLight ? "text-[#454545]" : "text-[#A4A7AF]"
              }`}
            >
              {PRICING_SECTION_COPY.subtitle}
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 self-start md:self-end px-3.5 py-1.5 rounded-full border font-mono text-[11px] font-semibold uppercase tracking-wider ${
              isLight
                ? "border-[#C69C2E]/50 bg-[#D4AF37]/10 text-[#8A6508]"
                : "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F5D061]"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PACKAGE CHECKOUT PENDING · DEMO SAFE</span>
          </div>
        </motion.div>

        {/* Responsive 3-Column Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PRICING_PACKAGES.map((pkg, index) => (
            <PricingCard
              key={pkg.id}
              pkg={pkg}
              index={index}
              onSelect={handleSelectPackage}
            />
          ))}
        </div>

        {/* Phase 4 & Phase 5: Separate General Razorpay Payment Options */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* General Flexible INR Payment Page */}
          <div
            className={`rounded-[24px] border p-6 flex flex-col justify-between gap-4 ${
              isLight
                ? "border-[#E5E5E5] bg-white/60"
                : "border-[#252830] bg-transparent"
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] uppercase tracking-widest ${
                    isLight ? "text-[#9A7209]" : "text-[#E5C158]"
                  }`}
                >
                  GENERAL PAYMENT PAGE · {generalPaymentPage.currency}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                    isLight
                      ? "border-[#E5E5E5] text-[#777777]"
                      : "border-[#252830] text-[#9A9CA3]"
                  }`}
                >
                  Flexible Amount ({generalPaymentPage.currency})
                </span>
              </div>
              <h3
                className={`font-grotesk text-lg font-semibold ${
                  isLight ? "text-[#111111]" : "text-white"
                }`}
              >
                Other collaboration amount
              </h3>
              <p
                className={`text-xs font-sans leading-relaxed ${
                  isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                }`}
              >
                {generalPaymentPage.note}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href={generalPaymentPage.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border font-grotesk text-xs font-semibold tracking-wide transition-all ${
                  isLight
                    ? "border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white"
                    : "border-[#D4AF37]/50 text-white hover:border-[#F5D061] hover:bg-white/[0.06]"
                }`}
              >
                <span>Open Payment Page ({generalPaymentPage.currency})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span
                className={`font-mono text-[10px] ${
                  isLight ? "text-[#777777]" : "text-[#9A9CA3]"
                }`}
              >
                Manual verification only
              </span>
            </div>
          </div>

          {/* Standalone Hosted Razorpay Button */}
          <div
            className={`rounded-[24px] border p-6 flex flex-col justify-between gap-4 ${
              isLight
                ? "border-[#E5E5E5] bg-white/60"
                : "border-[#252830] bg-transparent"
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] uppercase tracking-widest ${
                    isLight ? "text-[#9A7209]" : "text-[#E5C158]"
                  }`}
                >
                  HOSTED RAZORPAY BUTTON
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                    isLight
                      ? "border-[#E5E5E5] text-[#777777]"
                      : "border-[#252830] text-[#9A9CA3]"
                  }`}
                >
                  ID: {hostedButton.buttonId}
                </span>
              </div>
              <h3
                className={`font-grotesk text-lg font-semibold ${
                  isLight ? "text-[#111111]" : "text-white"
                }`}
              >
                Direct Hosted Checkout Option
              </h3>
              <p
                className={`text-xs font-sans leading-relaxed ${
                  isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                }`}
              >
                {hostedButton.note}
              </p>
            </div>

            <div className="pt-1">
              <RazorpayPaymentButton />
            </div>
          </div>
        </div>

        {/* Service Scope & Link Verification Disclosure */}
        <div
          className={`mt-8 flex items-start gap-2.5 text-xs font-mono leading-relaxed max-w-4xl ${
            isLight ? "text-[#777777]" : "text-[#9A9CA3]"
          }`}
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#D4AF37]" />
          <p>
            {PRICING_SECTION_COPY.disclaimer}{" "}
            Detected link{" "}
            <span className={isLight ? "text-[#454545]" : "text-[#D4D6DC]"}>
              {unassignedTestLinkInspection.resolvedLinkId}
            </span>{" "}
            is a Test-Mode ₹{unassignedTestLinkInspection.detectedAmountInr}{" "}
            {unassignedTestLinkInspection.detectedCurrency} link and is excluded from the $10 / $50 / $100 USD tiers until matching reusable links are verified.
          </p>
        </div>
      </div>

      {/* Modal */}
      <CollaborationModal
        pkg={selectedPkg}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
};
