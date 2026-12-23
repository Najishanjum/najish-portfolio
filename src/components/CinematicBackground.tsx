import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParticleField } from "@/components/ParticleField";
import { useTheme } from "@/context/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

export const CinematicBackground = () => {
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);
  const containerRef = useRef<HTMLDivElement>(null);
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const particlesWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    isLightRef.current = isLight;
    if (spotlightRef.current) {
      spotlightRef.current.style.background = isLight
        ? "radial-gradient(520px circle at 50% 34%, rgba(37, 99, 235, 0.055) 0%, rgba(148, 163, 184, 0.04) 45%, transparent 75%)"
        : "radial-gradient(460px circle at 50% 36%, rgba(255, 255, 255, 0.036) 0%, rgba(255, 255, 255, 0.012) 45%, transparent 75%)";
    }
  }, [isLight]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let rafId = 0;
    let isHidden = document.hidden;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.42;
    let currentX = targetX;
    let currentY = targetY;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.fromTo(
          containerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.9, ease: "power2.out" }
        );

        gsap.fromTo(
          particlesWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.4, delay: 0.15, ease: "power2.out" }
        );

        if (atmosphereRef.current) {
          gsap.to(atmosphereRef.current, {
            opacity: 0.45,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: document.body,
              start: "top top",
              end: "1200px top",
              scrub: 1.2,
            },
          });
        }
      }
    }, containerRef);

    const updateSpotlight = () => {
      if (!isHidden && isFinePointer && !prefersReducedMotion && spotlightRef.current) {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        spotlightRef.current.style.background = isLightRef.current
          ? `radial-gradient(620px circle at ${currentX.toFixed(
              1
            )}px ${currentY.toFixed(
              1
            )}px, rgba(37, 99, 235, 0.05) 0%, rgba(148, 163, 184, 0.03) 40%, rgba(250, 250, 248, 0) 72%)`
          : `radial-gradient(620px circle at ${currentX.toFixed(
              1
            )}px ${currentY.toFixed(
              1
            )}px, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.015) 38%, rgba(5, 5, 5, 0) 72%)`;
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && isFinePointer && !prefersReducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("visibilitychange", handleVisibilityChange);
      rafId = window.requestAnimationFrame(updateSpotlight);
    }

    return () => {
      ctx.revert();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`fixed inset-0 z-0 pointer-events-none select-none overflow-hidden transition-colors duration-500 ${
        isLight ? "bg-[#FAFAF8]" : "bg-[#050505]"
      }`}
    >
      {/* Base tonal gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 90% 65% at 50% 25%, #FFFFFF 0%, #FAFAF8 55%, #F2F3F5 100%)"
            : "radial-gradient(ellipse 85% 65% at 50% 38%, #111111 0%, #080808 48%, #050505 100%)",
        }}
      />

      {/* Subtle Swiss technical grid in light mode */}
      {isLight && (
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundSize: "48px 48px",
            backgroundImage:
              "linear-gradient(to right, rgba(17, 17, 17, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.032) 1px, transparent 1px)",
          }}
        />
      )}

      {/* Atmospheric center glow */}
      <div
        ref={atmosphereRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background: isLight
            ? "radial-gradient(circle 720px at 50% 32%, rgba(37, 99, 235, 0.06) 0%, rgba(148, 163, 184, 0.05) 42%, transparent 75%)"
            : "radial-gradient(circle 680px at 50% 40%, rgba(255, 255, 255, 0.045) 0%, rgba(160, 160, 160, 0.018) 42%, transparent 75%)",
        }}
      />

      {/* Dynamic cursor spotlight on desktop / static subtle radial on mobile */}
      <div ref={spotlightRef} className="absolute inset-0" />

      {/* Single adaptive particle system */}
      <div ref={particlesWrapRef} className="absolute inset-0">
        <ParticleField />
      </div>

      {/* Subtle edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 100% 95% at 50% 50%, transparent 62%, rgba(229, 229, 229, 0.35) 100%)"
            : "radial-gradient(ellipse 100% 95% at 50% 50%, transparent 55%, rgba(5, 5, 5, 0.72) 100%)",
        }}
      />
    </div>
  );
};
