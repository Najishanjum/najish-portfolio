import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Sparkles } from "lucide-react";
import {
  formatPackagePrice,
  isPackageCheckoutReady,
  type PricingPackage,
} from "@/lib/payment-config";
import { useTheme } from "@/context/ThemeContext";

interface PricingCardProps {
  pkg: PricingPackage;
  index: number;
  onSelect: (pkg: PricingPackage) => void;
}

export const PricingCard = ({ pkg, index, onSelect }: PricingCardProps) => {
  const { isLight } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isFeatured = Boolean(pkg.featured);
  const checkoutReady = isPackageCheckoutReady(pkg);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.45,
        delay: prefersReducedMotion ? 0 : index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      className={`group relative flex flex-col justify-between rounded-[28px] border p-7 sm:p-8 transition-all duration-300 backdrop-blur-sm ${
        isFeatured
          ? isLight
            ? "border-[#C69C2E]/60 bg-white/75 shadow-[0_24px_60px_-24px_rgba(198,156,46,0.28)] hover:border-[#B8860B] hover:shadow-[0_28px_70px_-22px_rgba(198,156,46,0.38)]"
            : "border-[#D4AF37]/55 bg-white/[0.025] shadow-[0_24px_60px_-24px_rgba(212,175,55,0.2)] hover:border-[#F5D061]/80 hover:shadow-[0_28px_70px_-20px_rgba(212,175,55,0.3)]"
          : isLight
            ? "border-[#E5E5E5] bg-white/60 hover:border-[#D4AF37]/70 hover:shadow-[0_22px_50px_-22px_rgba(17,17,17,0.14)]"
            : "border-[#252830] bg-transparent hover:border-[#D4AF37]/55 hover:shadow-[0_22px_55px_-22px_rgba(212,175,55,0.16)]"
      }`}
    >
      {/* Subtle golden corner aura (monochrome + gold only) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-500 ${
          isFeatured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(circle at 88% 8%, rgba(212, 175, 55, 0.11), transparent 52%)",
        }}
      />

      {/* Animated top hairline glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-px transition-opacity duration-500 ${
          isFeatured ? "opacity-90" : "opacity-0 group-hover:opacity-80"
        }`}
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.75), transparent)",
        }}
      />

      <div className="relative z-10 space-y-6">
        {/* Card Header: Tier code & Badge */}
        <div className="flex items-center justify-between gap-2 min-h-[28px]">
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
              isFeatured
                ? isLight
                  ? "text-[#9A7209] font-semibold"
                  : "text-[#E5C158] font-semibold"
                : isLight
                  ? "text-[#777777]"
                  : "text-[#9A9CA3]"
            }`}
          >
            {pkg.code} · {pkg.durationLabel}
          </span>

          {pkg.badge && (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-widest ${
                isLight
                  ? "border-[#C69C2E]/50 bg-[#D4AF37]/12 text-[#8A6508]"
                  : "border-[#D4AF37]/50 bg-[#D4AF37]/12 text-[#F5D061]"
              }`}
            >
              <Sparkles className="w-2.5 h-2.5" />
              <span>{pkg.badge}</span>
            </span>
          )}
        </div>

        {/* Package Title & Price */}
        <div>
          <h3
            className={`font-grotesk text-xl font-bold tracking-wide uppercase ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            {pkg.name}
          </h3>

          <div className="mt-3 flex items-baseline gap-2">
            <span
              className={`font-grotesk text-4xl sm:text-5xl font-bold tracking-tight ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              {pkg.currency === "INR" ? "₹" : "$"}
              {pkg.priceAmount}
            </span>
            <span
              className={`font-mono text-xs uppercase tracking-wider ${
                isLight ? "text-[#777777]" : "text-[#9A9CA3]"
              }`}
            >
              {pkg.currency} &middot; {pkg.billingType}
            </span>
          </div>

          <p
            className={`mt-3 text-sm font-sans leading-relaxed ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {pkg.summary}
          </p>
        </div>

        {/* Subtle Divider */}
        <div
          className={`h-px w-full ${
            isLight ? "bg-[#E5E5E5]" : "bg-[#252830]"
          }`}
        />

        {/* Deliverables */}
        <ul className="space-y-3" aria-label={`${pkg.name} deliverables`}>
          {pkg.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                  isFeatured
                    ? isLight
                      ? "border-[#C69C2E]/45 bg-[#D4AF37]/10 text-[#9A7209]"
                      : "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F5D061]"
                    : isLight
                      ? "border-[#E5E5E5] bg-[#F2F3F5] text-[#111111]"
                      : "border-[#252830] bg-[#0B0D10] text-white"
                }`}
              >
                <Check className="w-3 h-3" />
              </span>
              <span
                className={`text-sm font-sans leading-snug ${
                  isLight ? "text-[#454545]" : "text-[#D4D6DC]"
                }`}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action CTA & Checkout Readiness Status */}
      <div className="relative z-10 mt-8 pt-2 space-y-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
          {checkoutReady ? (
            <span
              className={`inline-flex items-center gap-1.5 ${
                isLight ? "text-[#8A6508]" : "text-[#F5D061]"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span>Ready to pay ({formatPackagePrice(pkg)})</span>
            </span>
          ) : (
            <span
              className={`inline-flex items-center gap-1.5 ${
                isLight ? "text-[#777777]" : "text-[#9A9CA3]"
              }`}
            >
              <Clock className="w-3 h-3 shrink-0" />
              <span>Payment setup pending</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(pkg)}
          className={`group/btn w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-grotesk text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 ${
            isFeatured
              ? isLight
                ? "light-dark-pill bg-[#111111] text-white hover:bg-[#1E1E1E] border border-[#C69C2E]/70 shadow-[0_12px_28px_-10px_rgba(17,17,17,0.3)] focus-visible:ring-offset-[#FAFAF8]"
                : "bg-white text-[#050505] hover:bg-[#F5E6B3] border border-[#D4AF37]/70 shadow-[0_12px_30px_-12px_rgba(212,175,55,0.45)] focus-visible:ring-offset-[#050505]"
              : isLight
                ? "border border-[#E5E5E5] bg-transparent text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white focus-visible:ring-offset-[#FAFAF8]"
                : "border border-[#252830] bg-transparent text-white hover:border-[#D4AF37]/70 hover:bg-white/[0.06] focus-visible:ring-offset-[#050505]"
          }`}
        >
          <span>{pkg.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
};
