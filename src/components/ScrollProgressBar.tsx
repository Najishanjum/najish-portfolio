import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

export const ScrollProgressBar = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none bg-gradient-to-r from-[#525252] via-white to-[#A0A0A0] shadow-[0_0_12px_rgba(255,255,255,0.45)]"
      style={{ scaleX }}
    />
  );
};
