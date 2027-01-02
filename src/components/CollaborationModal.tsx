import { useEffect, useState } from "react";
import { ShieldAlert, ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PRICING_SECTION_COPY, type PricingPackage } from "@/config/pricing";
import { getPaymentGateway } from "@/lib/payments/paymentGateway";
import type {
  CheckoutResult,
  CollaborationFormValues,
  PaymentStatusState,
} from "@/lib/payments/types";
import { PaymentStatus } from "@/components/PaymentStatus";
import { useTheme } from "@/context/ThemeContext";

interface CollaborationModalProps {
  pkg: PricingPackage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type FormErrors = Partial<Record<keyof CollaborationFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: CollaborationFormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.projectDescription.trim().length < 15) {
    errors.projectDescription =
      "Please share a brief project description (at least 15 characters).";
  }
  return errors;
}

export const CollaborationModal = ({
  pkg,
  open,
  onOpenChange,
}: CollaborationModalProps) => {
  const { isLight } = useTheme();
  const [formValues, setFormValues] = useState<CollaborationFormValues>({
    fullName: "",
    email: "",
    projectDescription: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<PaymentStatusState>("idle");
  const [checkoutResult, setCheckoutResult] = useState<CheckoutResult | null>(null);
  const [simulateFail, setSimulateFail] = useState(false);

  // Reset transient checkout state when switching packages or reopening cleanly
  useEffect(() => {
    if (open) {
      setErrors({});
      setStatus("idle");
      setCheckoutResult(null);
      setSimulateFail(false);
    }
  }, [open, pkg?.id]);

  if (!pkg) return null;

  const runDemoCheckout = async (
    outcome: "success" | "failed" | "cancelled"
  ) => {
    if (outcome !== "cancelled") {
      const validationErrors = validateForm(formValues);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length > 0) return;
    }

    setStatus("processing");
    try {
      const gateway = getPaymentGateway();
      const res = await gateway.executeCheckout({
        pkg,
        customer: formValues,
        simulateOutcome: outcome,
      });
      setCheckoutResult(res);
      setStatus(res.status);
    } catch {
      setCheckoutResult({
        status: "failed",
        mode: "demo",
        isDemo: true,
        referenceId: `DEMO-ERR-${pkg.id.toUpperCase()}`,
        packageId: pkg.id,
        packageName: pkg.name,
        displayPriceUsd: pkg.priceUsd,
        message: "Unexpected simulation error. No real payment was attempted.",
        timestampIso: new Date().toISOString(),
      });
      setStatus("failed");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runDemoCheckout(simulateFail ? "failed" : "success");
  };

  const handleCancelCheckout = () => {
    void runDemoCheckout("cancelled");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`max-w-lg max-h-[92dvh] overflow-y-auto rounded-[28px] border p-6 sm:p-8 shadow-2xl ${
          isLight
            ? "bg-white border-[#E5E5E5] text-[#111111]"
            : "bg-[#0B0D10] border-[#252830] text-white"
        }`}
      >
        <DialogHeader className="text-left space-y-2 pr-6">
          <div
            className={`inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-widest ${
              isLight
                ? "border-[#C69C2E]/60 bg-[#D4AF37]/12 text-[#8A6508]"
                : "border-[#D4AF37]/50 bg-[#D4AF37]/12 text-[#F5D061]"
            }`}
          >
            <ShieldAlert className="w-3 h-3" />
            <span>DEMO MODE — NO REAL PAYMENT</span>
          </div>

          <DialogTitle
            className={`font-display text-2xl sm:text-3xl tracking-tight ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            {pkg.name} &mdash; ${pkg.priceUsd} USD
          </DialogTitle>

          <DialogDescription
            className={`text-sm font-sans ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {pkg.summary}
          </DialogDescription>
        </DialogHeader>

        {status === "idle" ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 mt-2">
            {/* Package summary strip */}
            <div
              className={`rounded-2xl border p-3.5 text-xs space-y-1.5 ${
                isLight
                  ? "bg-[#FAFAF8] border-[#E5E5E5] text-[#454545]"
                  : "bg-[#12151B] border-[#252830] text-[#A4A7AF]"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="uppercase tracking-wider">Selected Package</span>
                <span
                  className={`font-semibold ${
                    isLight ? "text-[#111111]" : "text-white"
                  }`}
                >
                  {pkg.name} · ${pkg.priceUsd} USD ({pkg.billingType})
                </span>
              </div>
              <p className="leading-relaxed">
                Includes: {pkg.deliverables.join(" · ")}.
              </p>
            </div>

            {/* Full Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="collab-full-name"
                className={`block font-mono text-[11px] uppercase tracking-wider ${
                  isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                }`}
              >
                Full Name *
              </label>
              <input
                id="collab-full-name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Aarav Sharma"
                value={formValues.fullName}
                onChange={(e) => {
                  setFormValues((prev) => ({ ...prev, fullName: e.target.value }));
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-sans outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isLight
                    ? "bg-white border-[#E5E5E5] text-[#111111]"
                    : "bg-[#12151B] border-[#252830] text-white"
                }`}
              />
              {errors.fullName && (
                <p className="text-xs text-red-400 font-sans" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="collab-email"
                className={`block font-mono text-[11px] uppercase tracking-wider ${
                  isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                }`}
              >
                Email Address *
              </label>
              <input
                id="collab-email"
                type="email"
                autoComplete="email"
                placeholder="you@domain.com"
                value={formValues.email}
                onChange={(e) => {
                  setFormValues((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-sans outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isLight
                    ? "bg-white border-[#E5E5E5] text-[#111111]"
                    : "bg-[#12151B] border-[#252830] text-white"
                }`}
              />
              {errors.email && (
                <p className="text-xs text-red-400 font-sans" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Project Description */}
            <div className="space-y-1.5">
              <label
                htmlFor="collab-project-desc"
                className={`block font-mono text-[11px] uppercase tracking-wider ${
                  isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                }`}
              >
                Project Description *
              </label>
              <textarea
                id="collab-project-desc"
                rows={3}
                placeholder="Share your idea, goals, timeline, and what you want to focus on..."
                value={formValues.projectDescription}
                onChange={(e) => {
                  setFormValues((prev) => ({
                    ...prev,
                    projectDescription: e.target.value,
                  }));
                  if (errors.projectDescription) {
                    setErrors((prev) => ({
                      ...prev,
                      projectDescription: undefined,
                    }));
                  }
                }}
                aria-invalid={Boolean(errors.projectDescription)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-sans outline-none resize-none transition-colors focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isLight
                    ? "bg-white border-[#E5E5E5] text-[#111111]"
                    : "bg-[#12151B] border-[#252830] text-white"
                }`}
              />
              {errors.projectDescription && (
                <p className="text-xs text-red-400 font-sans" role="alert">
                  {errors.projectDescription}
                </p>
              )}
            </div>

            {/* Demo Test Option (No card input in Demo Mode) */}
            <div
              className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                isLight
                  ? "bg-[#FAFAF8] border-[#E5E5E5]"
                  : "bg-[#12151B]/70 border-[#252830]"
              }`}
            >
              <div className="text-[11px] font-mono leading-snug">
                <span className={isLight ? "text-[#111111]" : "text-white"}>
                  Test failure state
                </span>
                <p className={isLight ? "text-[#777777]" : "text-[#9A9CA3]"}>
                  No card details requested in Demo Mode.
                </p>
              </div>
              <input
                type="checkbox"
                checked={simulateFail}
                onChange={(e) => setSimulateFail(e.target.checked)}
                aria-label="Simulate payment failure for testing"
                className="h-4 w-4 accent-[#D4AF37] cursor-pointer"
              />
            </div>

            <p
              className={`text-[11px] font-sans leading-relaxed ${
                isLight ? "text-[#777777]" : "text-[#9A9CA3]"
              }`}
            >
              {PRICING_SECTION_COPY.disclaimer}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleCancelCheckout}
                className={`sm:w-1/3 py-3 px-4 rounded-full border font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isLight
                    ? "border-[#E5E5E5] text-[#454545] hover:border-[#111111] hover:text-[#111111]"
                    : "border-[#252830] text-[#A4A7AF] hover:border-white hover:text-white"
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full font-grotesk text-sm font-semibold tracking-wide transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isLight
                    ? "light-dark-pill bg-[#111111] text-white hover:bg-[#1E1E1E] border border-[#C69C2E]/70"
                    : "bg-white text-[#050505] hover:bg-[#F5E6B3] border border-[#D4AF37]/70"
                }`}
              >
                <span>
                  {simulateFail
                    ? `Simulate Failure ($${pkg.priceUsd} USD)`
                    : `Complete Demo Checkout ($${pkg.priceUsd} USD)`}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <PaymentStatus
            status={status}
            pkg={pkg}
            result={checkoutResult}
            customerName={formValues.fullName}
            customerEmail={formValues.email}
            onRetry={() => void runDemoCheckout("success")}
            onEditDetails={() => {
              setStatus("idle");
              setCheckoutResult(null);
            }}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
