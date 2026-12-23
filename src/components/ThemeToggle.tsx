import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle = ({ className = "" }: ThemeToggleProps) => {
  const { isLight, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={`relative w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        isLight
          ? "bg-white border-[#E5E5E5] text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] shadow-[0_2px_10px_rgba(17,17,17,0.06)] focus-visible:ring-[#2563EB] focus-visible:ring-offset-[#FAFAF8]"
          : "bg-[#080808]/80 border-[#1A1A1A] text-[#A0A0A0] hover:text-white hover:border-[#383838] focus-visible:ring-white focus-visible:ring-offset-[#050505]"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isLight ? (
          <motion.span
            key="sun"
            initial={prefersReduced ? { opacity: 1 } : { rotate: -70, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { rotate: 70, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center"
          >
            <Sun className="w-4 h-4" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={prefersReduced ? { opacity: 1 } : { rotate: 70, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { rotate: -70, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center"
          >
            <Moon className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};
