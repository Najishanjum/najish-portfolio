import { useState } from "react";
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  RotateCcw,
} from "lucide-react";
import type { PricingPackage } from "@/config/pricing";
import type { CheckoutResult, PaymentStatusState } from "@/lib/payments/types";
import { useTheme } from "@/context/ThemeContext";

interface PaymentStatusProps {
  status: PaymentStatusState;
  pkg: PricingPackage;
  result: CheckoutResult | null;
  customerName: string;
  customerEmail: string;
  onRetry: () => void;
  onEditDetails: () => void;
  onClose: () => void;
}

export const PaymentStatus = ({
  status,
  pkg,
  result,
  customerName,
  customerEmail,
  onRetry,
  onEditDetails,
  onClose,
}: PaymentStatusProps) => {
  const { isLight } = useTheme();
  const [copiedRef, setCopiedRef] = useState(false);

  const handleCopyRef = () => {
    if (!result?.referenceId) return;
    navigator.clipboard?.writeText(result.referenceId);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 1800);
  };

  if (status === "processing") {
    return (
      <div className="py-10 px-2 flex flex-col items-center text-center space-y-4">
        <div
          className={`w-14 h-14 rounded-full border flex items-center justify-center ${
            isLight
              ? "border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#9A7209]"
              : "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F5D061]"
          }`}
        >
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
            DEMO MODE — SIMULATING CHECKOUT
          </p>
          <h4
            className={`font-grotesk text-lg font-semibold ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            Processing {pkg.name} (${pkg.priceUsd} USD)
          </h4>
          <p
            className={`text-sm max-w-sm ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            Simulating checkout locally. No card data or real charge is executed.
          </p>
        </div>
      </div>
    );
  }

  if (status === "success" && result) {
    return (
      <div className="py-4 space-y-5">
        <div className="flex flex-col items-center text-center space-y-3">
          <div
            className={`w-14 h-14 rounded-full border flex items-center justify-center ${
              isLight
                ? "border-[#C69C2E]/60 bg-[#D4AF37]/12 text-[#8A6508]"
                : "border-[#D4AF37]/60 bg-[#D4AF37]/12 text-[#F5D061]"
            }`}
          >
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <span
            className={`inline-flex items-center px-3 py-1 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-widest ${
              isLight
                ? "border-[#C69C2E]/50 bg-[#D4AF37]/10 text-[#8A6508]"
                : "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F5D061]"
            }`}
          >
            DEMO CONFIRMATION — NO REAL PAYMENT
          </span>

          <h4
            className={`font-display text-2xl tracking-tight ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            Demo Session Recorded
          </h4>
          <p
            className={`text-sm max-w-md ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {result.message}
          </p>
        </div>

        {/* Demo summary box */}
        <div
          className={`rounded-2xl border p-4 space-y-2.5 text-xs font-mono ${
            isLight
              ? "bg-[#FAFAF8] border-[#E5E5E5] text-[#454545]"
              : "bg-[#12151B] border-[#252830] text-[#A4A7AF]"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span>DEMO REFERENCE</span>
            <button
              type="button"
              onClick={handleCopyRef}
              className={`inline-flex items-center gap-1.5 font-semibold cursor-pointer ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
              title="Copy demo reference"
            >
              <span>{result.referenceId}</span>
              {copiedRef ? (
                <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
              ) : (
                <Copy className="w-3.5 h-3.5 opacity-70" />
              )}
            </button>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span>PACKAGE</span>
            <span className={isLight ? "text-[#111111] font-semibold" : "text-white font-semibold"}>
              {result.packageName} (${result.displayPriceUsd} USD · Demo)
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span>REQUESTED BY</span>
            <span className="truncate max-w-[220px]">
              {customerName} ({customerEmail})
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={onEditDetails}
            className={`flex-1 py-2.5 px-4 rounded-full border font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isLight
                ? "border-[#E5E5E5] text-[#454545] hover:border-[#111111] hover:text-[#111111]"
                : "border-[#252830] text-[#A4A7AF] hover:border-white hover:text-white"
            }`}
          >
            Test Another Outcome
          </button>
          <button
            type="button"
            onClick={onClose}
            className={`flex-1 py-2.5 px-4 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isLight
                ? "light-dark-pill bg-[#111111] text-white hover:bg-[#1E1E1E]"
                : "bg-white text-[#050505] hover:bg-[#F2F2F2]"
            }`}
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="py-4 space-y-5 text-center">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-14 h-14 rounded-full border border-red-500/40 bg-red-500/10 text-red-400 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-red-400">
            DEMO MODE — SIMULATED FAILURE
          </span>
          <h4
            className={`font-display text-2xl ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            Simulated Payment Failed
          </h4>
          <p
            className={`text-sm max-w-md ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {result?.message ||
              "The simulated payment did not succeed. No real funds were charged."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onRetry}
            className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isLight
                ? "light-dark-pill bg-[#111111] text-white hover:bg-[#1E1E1E]"
                : "bg-white text-[#050505] hover:bg-[#F2F2F2]"
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retry Demo Checkout</span>
          </button>
          <button
            type="button"
            onClick={onEditDetails}
            className={`flex-1 py-2.5 px-4 rounded-full border font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isLight
                ? "border-[#E5E5E5] text-[#454545] hover:border-[#111111] hover:text-[#111111]"
                : "border-[#252830] text-[#A4A7AF] hover:border-white hover:text-white"
            }`}
          >
            Back to Details
          </button>
        </div>
      </div>
    );
  }

  if (status === "cancelled") {
    return (
      <div className="py-4 space-y-5 text-center">
        <div className="flex flex-col items-center space-y-3">
          <div
            className={`w-14 h-14 rounded-full border flex items-center justify-center ${
              isLight
                ? "border-[#E5E5E5] bg-[#F2F3F5] text-[#454545]"
                : "border-[#252830] bg-[#12151B] text-[#A4A7AF]"
            }`}
          >
            <Ban className="w-6 h-6" />
          </div>
          <span
            className={`font-mono text-[10px] uppercase tracking-widest ${
              isLight ? "text-[#777777]" : "text-[#9A9CA3]"
            }`}
          >
            DEMO MODE — CHECKOUT CANCELLED
          </span>
          <h4
            className={`font-display text-2xl ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            Session Cancelled
          </h4>
          <p
            className={`text-sm max-w-md ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {result?.message ||
              "You cancelled the demo checkout flow. No action was taken."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onEditDetails}
            className={`flex-1 py-2.5 px-4 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isLight
                ? "light-dark-pill bg-[#111111] text-white hover:bg-[#1E1E1E]"
                : "bg-white text-[#050505] hover:bg-[#F2F2F2]"
            }`}
          >
            Resume Session
          </button>
          <button
            type="button"
            onClick={onClose}
            className={`flex-1 py-2.5 px-4 rounded-full border font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isLight
                ? "border-[#E5E5E5] text-[#454545] hover:border-[#111111] hover:text-[#111111]"
                : "border-[#252830] text-[#A4A7AF] hover:border-white hover:text-white"
            }`}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return null;
};
