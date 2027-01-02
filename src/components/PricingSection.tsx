import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import {
  PRICING_PACKAGES,
  PRICING_SECTION_COPY,
  type PricingPackage,
} from "@/config/pricing";
import { PricingCard } from "@/components/PricingCard";
import { CollaborationModal } from "@/components/CollaborationModal";
import { useTheme } from "@/context/ThemeContext";

export const PricingSection = () => {
  const { isLight } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [selectedPkg, setSelectedPkg] = useState<PricingPackage | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSelectPackage = (pkg: PricingPackage) => {
    setSelectedPkg(pkg);
    setModalOpen(true);
  };

  return (
    <section
      id="collaborate-pricing"
      aria-label="Collaborate on a Project"
      className={`relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t overflow-hidden ${
        isLight ? "border-[#E5E5E5] text-[#111111]" : "border-[#252830] text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Eyebrow Row */}
        <div
          className={`flex items-center justify-between pb-6 border-b mb-12 sm:mb-14 ${
            isLight ? "border-[#E5E5E5]" : "border-[#252830]"
          }`}
        >
          <span className="editorial-eyebrow">{PRICING_SECTION_COPY.eyebrow}</span>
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
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>DEMO MODE — NO REAL PAYMENT</span>
          </div>
        </motion.div>

        {/* Responsive 3-Column Grid */}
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

        {/* Service Scope & Razorpay Note */}
        <p
          className={`mt-8 text-xs font-mono leading-relaxed max-w-3xl ${
            isLight ? "text-[#777777]" : "text-[#9A9CA3]"
          }`}
        >
          {PRICING_SECTION_COPY.disclaimer}
        </p>
      </div>

      {/* Demo Checkout Modal */}
      <CollaborationModal
        pkg={selectedPkg}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
};
