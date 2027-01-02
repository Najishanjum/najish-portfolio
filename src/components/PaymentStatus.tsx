import { useState } from "react";
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { formatPackagePrice, type PricingPackage } from "@/lib/payment-config";
import type { CheckoutResult, PaymentStatusState } from "@/lib/payments/types";
import { useTheme } from "@/context/ThemeContext";

interface PaymentStatusProps {
  status: PaymentStatusState;
  pkg: PricingPackage;
  result: CheckoutResult | null;
  customerName: string;
  customerEmail: string;
  projectName: string;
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
  projectName,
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

  if (status === "processing" || status === "redirecting") {
    const isRedirect = status === "redirecting";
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
            {isRedirect ? "REDIRECTING TO RAZORPAY" : "DEMO SIMULATION IN PROGRESS"}
          </p>
          <h4
            className={`font-grotesk text-lg font-semibold ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            {pkg.name} ({formatPackagePrice(pkg)})
          </h4>
          <p
            className={`text-sm max-w-sm ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {isRedirect
              ? "Opening Razorpay-hosted HTTPS checkout in a secure tab..."
              : "Simulating checkout state locally. No real payment is executed."}
          </p>
        </div>
      </div>
    );
  }

  if (status === "pending_verification" && result) {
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
            <Clock className="w-7 h-7" />
          </div>

          <span
            className={`inline-flex items-center px-3 py-1 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-widest ${
              isLight
                ? "border-[#C69C2E]/50 bg-[#D4AF37]/10 text-[#8A6508]"
                : "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F5D061]"
            }`}
          >
            PAYMENT PENDING VERIFICATION
          </span>

          <h4
            className={`font-display text-2xl tracking-tight ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            Awaiting Manual or Webhook Verification
          </h4>

          <p
            className={`text-sm max-w-md leading-relaxed ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            Automatic verification is not available for standalone Razorpay link redirects. Do not consider this session paid until confirmed via Razorpay Dashboard or server webhook.
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 space-y-2 text-xs font-mono ${
            isLight
              ? "bg-[#FAFAF8] border-[#E5E5E5] text-[#454545]"
              : "bg-[#12151B] border-[#252830] text-[#A4A7AF]"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span>SESSION REF</span>
            <span className={isLight ? "text-[#111111]" : "text-white"}>
              {result.referenceId}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span>PACKAGE</span>
            <span>
              {result.packageName} ({formatPackagePrice(pkg)})
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span>PROJECT</span>
            <span className="truncate max-w-[220px]">{projectName}</span>
          </div>
        </div>

        {result.redirectUrl && (
          <a
            href={result.redirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
              isLight
                ? "border-[#C69C2E]/60 text-[#8A6508] hover:bg-[#D4AF37]/10"
                : "border-[#D4AF37]/50 text-[#F5D061] hover:bg-[#D4AF37]/10"
            }`}
          >
            <span>Re-open Razorpay Checkout</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}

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
            Back to Form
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

  if (status === "confirmed" && result) {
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
            {result.isDemo
              ? "DEMO CONFIRMATION — NOT A REAL PAYMENT"
              : "PAYMENT CONFIRMED"}
          </span>

          <h4
            className={`font-display text-2xl tracking-tight ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            {result.isDemo ? "Demo Simulation Confirmed" : "Payment Confirmed"}
          </h4>

          <p
            className={`text-sm max-w-md ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {result.message}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 space-y-2.5 text-xs font-mono ${
            isLight
              ? "bg-[#FAFAF8] border-[#E5E5E5] text-[#454545]"
              : "bg-[#12151B] border-[#252830] text-[#A4A7AF]"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span>{result.isDemo ? "DEMO REFERENCE" : "PAYMENT REF"}</span>
            <button
              type="button"
              onClick={handleCopyRef}
              className={`inline-flex items-center gap-1.5 font-semibold cursor-pointer ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
              title="Copy reference"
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
              {result.packageName} ({formatPackagePrice(pkg)} · {result.isDemo ? "Demo" : "Live"})
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span>PROJECT</span>
            <span className="truncate max-w-[220px]">{projectName}</span>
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
            Back to Form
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
            PAYMENT FAILED OR UNAVAILABLE
          </span>
          <h4
            className={`font-display text-2xl ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            {result?.isDemo ? "Simulated Payment Failed" : "Checkout Not Completed"}
          </h4>
          <p
            className={`text-sm max-w-md ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {result?.message ||
              "The payment did not succeed or link setup is pending. No charge was made."}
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
            <span>Retry</span>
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
            Back to Form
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
            PAYMENT CANCELLED
          </span>
          <h4
            className={`font-display text-2xl ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            Checkout Cancelled
          </h4>
          <p
            className={`text-sm max-w-md ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {result?.message ||
              "You cancelled the payment flow before completion."}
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
            Resume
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
