import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, ShieldAlert } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  PRICING_SECTION_COPY,
  RAZORPAY_PAYMENT_CONFIG,
  formatPackagePrice,
  isPackageCheckoutReady,
  type PricingPackage,
} from "@/lib/payment-config";
import { demoPaymentAdapter } from "@/lib/payments/demoAdapter";
import { razorpayPaymentAdapter } from "@/lib/payments/razorpayAdapter";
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
  if (values.projectName.trim().length < 2) {
    errors.projectName = "Please enter a project name (at least 2 characters).";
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
    projectName: "",
    projectDescription: "",
    projectTimeline: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<PaymentStatusState>("ready");
  const [checkoutResult, setCheckoutResult] = useState<CheckoutResult | null>(null);
  const [demoOutcome, setDemoOutcome] = useState<
    "confirmed" | "failed" | "cancelled"
  >("confirmed");

  useEffect(() => {
    if (open) {
      setErrors({});
      setStatus("ready");
      setCheckoutResult(null);
      setDemoOutcome("confirmed");
    }
  }, [open, pkg?.id]);

  if (!pkg) return null;

  const checkoutReady = isPackageCheckoutReady(pkg);

  const handleRazorpayContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!checkoutReady || !pkg.razorpayPaymentUrl) return;

    setStatus("redirecting");
    const res = await razorpayPaymentAdapter.executeCheckout({
      pkg,
      customer: formValues,
    });
    if (res.redirectUrl && typeof window !== "undefined") {
      window.open(res.redirectUrl, "_blank", "noopener,noreferrer");
    }
    setCheckoutResult(res);
    setStatus(res.status);
  };

  const handleDemoTest = async (
    outcome: "confirmed" | "failed" | "cancelled"
  ) => {
    if (outcome !== "cancelled") {
      const validationErrors = validateForm(formValues);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length > 0) return;
    }

    setStatus("processing");
    const res = await demoPaymentAdapter.executeCheckout({
      pkg,
      customer: formValues,
      simulateOutcome: outcome,
    });
    setCheckoutResult(res);
    setStatus(res.status);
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
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-widest ${
                checkoutReady
                  ? isLight
                    ? "border-[#C69C2E]/60 bg-[#D4AF37]/12 text-[#8A6508]"
                    : "border-[#D4AF37]/50 bg-[#D4AF37]/12 text-[#F5D061]"
                  : isLight
                    ? "border-[#E5E5E5] bg-[#F2F3F5] text-[#454545]"
                    : "border-[#252830] bg-[#12151B] text-[#A4A7AF]"
              }`}
            >
              {checkoutReady ? (
                <>
                  <ShieldAlert className="w-3 h-3" />
                  <span>READY TO PAY · RAZORPAY ({RAZORPAY_PAYMENT_CONFIG.mode.toUpperCase()})</span>
                </>
              ) : (
                <>
                  <Clock className="w-3 h-3" />
                  <span>PAYMENT SETUP PENDING</span>
                </>
              )}
            </span>
          </div>

          <DialogTitle
            className={`font-display text-2xl sm:text-3xl tracking-tight ${
              isLight ? "text-[#111111]" : "text-white"
            }`}
          >
            {pkg.name} &mdash; {formatPackagePrice(pkg)}
          </DialogTitle>

          <DialogDescription
            className={`text-sm font-sans ${
              isLight ? "text-[#454545]" : "text-[#A4A7AF]"
            }`}
          >
            {pkg.summary}
          </DialogDescription>
        </DialogHeader>

        {status === "ready" ? (
          <form onSubmit={handleRazorpayContinue} noValidate className="space-y-4 mt-2">
            {/* Selected Package Summary */}
            <div
              className={`rounded-2xl border p-3.5 text-xs space-y-1.5 ${
                isLight
                  ? "bg-[#FAFAF8] border-[#E5E5E5] text-[#454545]"
                  : "bg-[#12151B] border-[#252830] text-[#A4A7AF]"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="uppercase tracking-wider">Package &amp; Currency</span>
                <span
                  className={`font-semibold ${
                    isLight ? "text-[#111111]" : "text-white"
                  }`}
                >
                  {pkg.name} · {formatPackagePrice(pkg)} ({pkg.billingType})
                </span>
              </div>
              <p className="leading-relaxed">
                Includes: {pkg.deliverables.join(" · ")}.
              </p>
              {!checkoutReady && (
                <p
                  className={`pt-1 font-mono text-[11px] ${
                    isLight ? "text-[#8A6508]" : "text-[#F5D061]"
                  }`}
                >
                  {pkg.pendingReason ||
                    "Matching reusable Razorpay link is not configured yet."}
                </p>
              )}
            </div>

            {/* Full Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                  placeholder="Your full name"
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
            </div>

            {/* Project Name & Optional Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="collab-project-name"
                  className={`block font-mono text-[11px] uppercase tracking-wider ${
                    isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                  }`}
                >
                  Project Name *
                </label>
                <input
                  id="collab-project-name"
                  type="text"
                  placeholder="e.g. AI Copilot MVP"
                  value={formValues.projectName}
                  onChange={(e) => {
                    setFormValues((prev) => ({
                      ...prev,
                      projectName: e.target.value,
                    }));
                    if (errors.projectName) {
                      setErrors((prev) => ({ ...prev, projectName: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.projectName)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-sans outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isLight
                      ? "bg-white border-[#E5E5E5] text-[#111111]"
                      : "bg-[#12151B] border-[#252830] text-white"
                  }`}
                />
                {errors.projectName && (
                  <p className="text-xs text-red-400 font-sans" role="alert">
                    {errors.projectName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="collab-timeline"
                  className={`block font-mono text-[11px] uppercase tracking-wider ${
                    isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                  }`}
                >
                  Timeline (Optional)
                </label>
                <input
                  id="collab-timeline"
                  type="text"
                  placeholder="e.g. 2-4 weeks"
                  value={formValues.projectTimeline}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      projectTimeline: e.target.value,
                    }))
                  }
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-sans outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isLight
                      ? "bg-white border-[#E5E5E5] text-[#111111]"
                      : "bg-[#12151B] border-[#252830] text-white"
                  }`}
                />
              </div>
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
                placeholder="Share your goals, tech context, and what you want to accomplish..."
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

            {/* No auto-linking disclosure & zero card-capture note */}
            <p
              className={`text-[11px] font-sans leading-relaxed ${
                isLight ? "text-[#777777]" : "text-[#9A9CA3]"
              }`}
            >
              This form validates your details locally and is not automatically linked to a Razorpay transaction unless server-side order &amp; webhook verification is active. Card/banking details are never collected on this site. {PRICING_SECTION_COPY.disclaimer}
            </p>

            {/* Primary Razorpay Continue Button (Disabled when package link is unverified) */}
            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={!checkoutReady}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full font-grotesk text-sm font-semibold tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  checkoutReady
                    ? isLight
                      ? "light-dark-pill bg-[#111111] text-white hover:bg-[#1E1E1E] border border-[#C69C2E]/70 cursor-pointer"
                      : "bg-white text-[#050505] hover:bg-[#F5E6B3] border border-[#D4AF37]/70 cursor-pointer"
                    : isLight
                      ? "bg-[#F2F3F5] text-[#777777] border border-[#E5E5E5] cursor-not-allowed"
                      : "bg-[#12151B] text-[#777B85] border border-[#252830] cursor-not-allowed"
                }`}
              >
                <span>
                  {checkoutReady
                    ? `Continue to Payment (${formatPackagePrice(pkg)})`
                    : "Continue to Payment — Payment Setup Pending"}
                </span>
                {checkoutReady && <ArrowUpRight className="w-4 h-4" />}
              </button>

              {/* Separate Safe Demo Testing Controls */}
              {RAZORPAY_PAYMENT_CONFIG.allowDemoSimulation && (
                <div
                  className={`rounded-2xl border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                    isLight
                      ? "bg-[#FAFAF8] border-[#E5E5E5]"
                      : "bg-[#12151B]/60 border-[#252830]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] font-mono">
                    <span
                      className={
                        isLight ? "text-[#8A6508]" : "text-[#F5D061]"
                      }
                    >
                      DEMO MODE:
                    </span>
                    <select
                      aria-label="Select simulated payment outcome"
                      value={demoOutcome}
                      onChange={(e) =>
                        setDemoOutcome(
                          e.target.value as "confirmed" | "failed" | "cancelled"
                        )
                      }
                      className={`rounded-lg border px-2 py-1 text-[11px] font-mono outline-none ${
                        isLight
                          ? "bg-white border-[#E5E5E5] text-[#111111]"
                          : "bg-[#0B0D10] border-[#252830] text-white"
                      }`}
                    >
                      <option value="confirmed">Simulate Confirmed</option>
                      <option value="failed">Simulate Failed</option>
                      <option value="cancelled">Simulate Cancelled</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleDemoTest(demoOutcome)}
                    className={`px-3.5 py-1.5 rounded-full border font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                      isLight
                        ? "border-[#C69C2E]/60 text-[#8A6508] hover:bg-[#D4AF37]/12"
                        : "border-[#D4AF37]/50 text-[#F5D061] hover:bg-[#D4AF37]/12"
                    }`}
                  >
                    Run Demo Test
                  </button>
                </div>
              )}
            </div>
          </form>
        ) : (
          <PaymentStatus
            status={status}
            pkg={pkg}
            result={checkoutResult}
            customerName={formValues.fullName}
            customerEmail={formValues.email}
            projectName={formValues.projectName}
            onRetry={() => void handleDemoTest("confirmed")}
            onEditDetails={() => {
              setStatus("ready");
              setCheckoutResult(null);
            }}
            onClose={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
