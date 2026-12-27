import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const STORAGE_KEY = "portfolio_view_counted";
const COUNT_KEY = "portfolio_view_count";

function getStoredCount(): number {
  try {
    const stored = localStorage.getItem(COUNT_KEY);
    return stored ? parseInt(stored, 10) : 1042;
  } catch {
    return 1042;
  }
}

function incrementCount(): number {
  const current = getStoredCount();
  const hasVisited = sessionStorage.getItem(STORAGE_KEY);
  if (!hasVisited) {
    const newCount = current + 1;
    localStorage.setItem(COUNT_KEY, String(newCount));
    sessionStorage.setItem(STORAGE_KEY, "true");
    return newCount;
  }
  return current;
}

export const ViewCounter = () => {
  const { isLight } = useTheme();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const total = incrementCount();
    setCount(total);
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-6 left-6 z-40 group cursor-default"
          style={{
            bottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
            left: "calc(1.5rem + env(safe-area-inset-left, 0px))",
          }}
        >
          <div
            className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border shadow-lg transition-all duration-300 ${
              isLight
                ? "bg-white/95 backdrop-blur-md border-[#E5E5E5] hover:border-[#2563EB]/50 shadow-[0_8px_24px_-8px_rgba(17,17,17,0.12)]"
                : "bg-[#0B0D10]/90 backdrop-blur-md border-[#252830] hover:border-[#246BFD]/50"
            }`}
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Eye
                className={`w-3.5 h-3.5 ${
                  isLight ? "text-[#2563EB]" : "text-[#246BFD]"
                }`}
              />
            </motion.div>
            <span
              className={`font-mono text-xs font-semibold ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              {count.toLocaleString()}
            </span>
            <span
              className={`font-mono text-[10px] uppercase tracking-wider ${
                isLight ? "text-[#777777]" : "text-[#9A9CA3]"
              }`}
            >
              VIEWS
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
