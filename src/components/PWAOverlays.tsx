import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share, PlusSquare, Smartphone, RefreshCw, X } from "lucide-react";
import { usePWA } from "@/context/PWAContext";
import { useTheme } from "@/context/ThemeContext";

export const PWAOverlays = () => {
  const { isLight } = useTheme();
  const {
    showIOSGuide,
    setShowIOSGuide,
    needRefresh,
    updateApp,
    dismissUpdate,
  } = usePWA();

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowIOSGuide(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showIOSGuide, setShowIOSGuide]);

  return (
    <>
      {/* Deployment Update Toast */}
      <AnimatePresence>
        {needRefresh && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
            className="fixed left-1/2 -translate-x-1/2 z-[85] w-[calc(100vw-2rem)] max-w-sm"
            style={{
              bottom: "calc(5.25rem + env(safe-area-inset-bottom, 0px))",
            }}
          >
            <div
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border backdrop-blur-xl shadow-2xl ${
                isLight
                  ? "bg-white/95 border-[#E5E5E5] text-[#111111] shadow-[0_20px_45px_-12px_rgba(17,17,17,0.16)]"
                  : "bg-[#0B0D10]/95 border-[#252830] text-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)]"
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                    isLight ? "text-[#2563EB]" : "text-[#246BFD]"
                  }`}
                >
                  Update Available
                </p>
                <p
                  className={`text-xs truncate ${
                    isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                  }`}
                >
                  A newer portfolio build is ready.
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={updateApp}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    isLight
                      ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                      : "bg-[#246BFD] text-white hover:bg-[#4D8DFF]"
                  }`}
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reload</span>
                </button>
                <button
                  type="button"
                  onClick={dismissUpdate}
                  aria-label="Dismiss update notification"
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                    isLight
                      ? "text-[#777777] hover:text-[#111111] hover:bg-[#F2F3F5]"
                      : "text-[#9A9CA3] hover:text-white hover:bg-[#12151B]"
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS Add to Home Screen Instructions Modal */}
      <AnimatePresence>
        {showIOSGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-end sm:items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setShowIOSGuide(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="ios-install-title"
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-md rounded-[28px] border p-6 shadow-2xl ${
                isLight
                  ? "bg-white border-[#E5E5E5] text-[#111111]"
                  : "bg-[#0B0D10] border-[#252830] text-white"
              }`}
              style={{
                marginBottom: "env(safe-area-inset-bottom, 0px)",
              }}
            >
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close installation instructions"
                className={`absolute top-5 right-5 p-2 rounded-full border transition-colors cursor-pointer ${
                  isLight
                    ? "border-[#E5E5E5] text-[#454545] hover:border-[#2563EB] hover:text-[#111111]"
                    : "border-[#252830] text-[#9A9CA3] hover:border-[#246BFD] hover:text-white"
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4 pr-8">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${
                    isLight
                      ? "bg-[#F2F3F5] border-[#E5E5E5] text-[#2563EB]"
                      : "bg-[#12151B] border-[#252830] text-[#246BFD]"
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest ${
                      isLight ? "text-[#2563EB]" : "text-[#246BFD]"
                    }`}
                  >
                    [ INSTALL ON IOS ]
                  </span>
                  <h2
                    id="ios-install-title"
                    className="font-display text-xl tracking-tight"
                  >
                    Add Najish to Home Screen
                  </h2>
                </div>
              </div>

              <p
                className={`text-sm mb-5 leading-relaxed ${
                  isLight ? "text-[#454545]" : "text-[#A4A7AF]"
                }`}
              >
                Install this portfolio as a standalone app in Safari for full-screen access:
              </p>

              <ol className="space-y-3 text-sm">
                <li
                  className={`flex items-start gap-3 p-3 rounded-2xl border ${
                    isLight
                      ? "bg-[#FAFAF8] border-[#E5E5E5]"
                      : "bg-[#12151B] border-[#252830]"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                      isLight
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#246BFD] text-white"
                    }`}
                  >
                    1
                  </span>
                  <div className="flex-1 pt-0.5">
                    Tap the{" "}
                    <span className="inline-flex items-center gap-1 font-semibold">
                      Share <Share className="w-3.5 h-3.5 inline" />
                    </span>{" "}
                    button in your Safari toolbar.
                  </div>
                </li>

                <li
                  className={`flex items-start gap-3 p-3 rounded-2xl border ${
                    isLight
                      ? "bg-[#FAFAF8] border-[#E5E5E5]"
                      : "bg-[#12151B] border-[#252830]"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                      isLight
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#246BFD] text-white"
                    }`}
                  >
                    2
                  </span>
                  <div className="flex-1 pt-0.5">
                    Scroll down and select{" "}
                    <span className="inline-flex items-center gap-1 font-semibold">
                      Add to Home Screen{" "}
                      <PlusSquare className="w-3.5 h-3.5 inline" />
                    </span>
                    .
                  </div>
                </li>

                <li
                  className={`flex items-start gap-3 p-3 rounded-2xl border ${
                    isLight
                      ? "bg-[#FAFAF8] border-[#E5E5E5]"
                      : "bg-[#12151B] border-[#252830]"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                      isLight
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#246BFD] text-white"
                    }`}
                  >
                    3
                  </span>
                  <div className="flex-1 pt-0.5">
                    Tap <span className="font-semibold">Add</span> in the top-right corner to install.
                  </div>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className={`mt-5 w-full py-2.5 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  isLight
                    ? "light-dark-pill bg-[#111111] text-white hover:bg-[#2563EB]"
                    : "bg-white text-[#050505] hover:bg-[#F2F2F2]"
                }`}
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
