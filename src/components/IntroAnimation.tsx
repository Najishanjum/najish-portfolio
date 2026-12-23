import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

interface IntroAnimationProps {
  onComplete: () => void;
}

export const IntroAnimation = ({ onComplete }: IntroAnimationProps) => {
  const { isLight } = useTheme();
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const duration = 1600;
    const interval = 20;
    const increment = (100 / duration) * interval;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 400);
      }, 250);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${
            isLight ? "bg-[#FAFAF8] text-[#111111]" : "bg-[#050505] text-white"
          }`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Brand Mark */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-8"
          >
            <div
              className={`font-grotesk font-bold text-5xl sm:text-7xl tracking-tight mb-2 ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              &lt;NA{" "}
              <span className={isLight ? "text-[#2563EB]" : "text-[#A0A0A0]"}>
                /&gt;
              </span>
            </div>
            <p
              className={`font-mono text-xs uppercase tracking-widest ${
                isLight ? "text-[#777777]" : "text-[#A0A0A0]"
              }`}
            >
              NAJISH ANJUM &middot; PORTFOLIO 2026
            </p>
          </motion.div>

          {/* Progress Bar Container */}
          <div className="w-64 sm:w-80 space-y-2">
            <div
              className={`h-1 w-full rounded-full overflow-hidden border ${
                isLight
                  ? "bg-[#F2F3F5] border-[#E5E5E5]"
                  : "bg-[#111111] border-[#1A1A1A]"
              }`}
            >
              <motion.div
                className={`h-full ${isLight ? "bg-[#2563EB]" : "bg-white"}`}
                style={{
                  width: `${progress}%`,
                  transition: "width 0.05s linear",
                }}
              />
            </div>

            <div
              className={`flex items-center justify-between font-mono text-[11px] ${
                isLight ? "text-[#454545]" : "text-[#A0A0A0]"
              }`}
            >
              <span
                className={`font-bold ${
                  isLight ? "text-[#111111]" : "text-white"
                }`}
              >
                {Math.round(progress)}%
              </span>
              <span>INITIALIZING SYSTEM...</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
