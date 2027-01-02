import { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { RAZORPAY_PAYMENT_CONFIG } from "@/lib/payment-config";
import { useTheme } from "@/context/ThemeContext";

interface RazorpayPaymentButtonProps {
  buttonId?: string;
  scriptSrc?: string;
  className?: string;
}

/**
 * Reusable client-side wrapper for Razorpay's official Hosted Payment Button embed.
 * Creates an isolated <form> inside a stable ref container, prevents duplicate script injection
 * across React re-renders, cleans up on unmount, and never nests inside another <form>.
 */
export const RazorpayPaymentButton = ({
  buttonId = RAZORPAY_PAYMENT_CONFIG.hostedButton.buttonId,
  scriptSrc = RAZORPAY_PAYMENT_CONFIG.hostedButton.scriptSrc,
  className = "",
}: RazorpayPaymentButtonProps) => {
  const { isLight } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptState, setScriptState] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = containerRef.current;
    if (!container) return;

    setScriptState("loading");
    container.replaceChildren();

    const form = document.createElement("form");
    form.setAttribute("data-razorpay-host", buttonId);

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.async = true;
    script.setAttribute("data-payment_button_id", buttonId);

    const handleLoad = () => setScriptState("ready");
    const handleError = () => setScriptState("error");

    script.addEventListener("load", handleLoad);
    script.addEventListener("error", handleError);

    form.appendChild(script);
    container.appendChild(form);

    return () => {
      script.removeEventListener("load", handleLoad);
      script.removeEventListener("error", handleError);
      container.replaceChildren();
    };
  }, [buttonId, scriptSrc]);

  return (
    <div className={`space-y-2 ${className}`}>
      {scriptState === "loading" && (
        <div
          className={`inline-flex items-center gap-2 text-xs font-mono ${
            isLight ? "text-[#777777]" : "text-[#9A9CA3]"
          }`}
        >
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Loading Razorpay button…</span>
        </div>
      )}

      {scriptState === "error" && (
        <div
          role="status"
          className={`inline-flex items-center gap-2 text-xs font-mono ${
            isLight ? "text-[#8A6508]" : "text-[#F5D061]"
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>
            Unable to load Razorpay button (offline or script blocked).
          </span>
        </div>
      )}

      <div
        ref={containerRef}
        className="min-h-[42px] flex items-center"
        aria-label="Razorpay Hosted Payment Button"
      />
    </div>
  );
};
