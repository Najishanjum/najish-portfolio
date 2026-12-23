import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface Particle {
  x: number;
  y: number;
  radius: number;
  depth: number; // 0.25 (far) -> 1.0 (near)
  baseAlpha: number;
  vx: number;
  vy: number;
  twinkleSpeed: number;
  twinklePhase: number;
  toneIndex: number;
}

const DARK_TONES = ["255, 255, 255", "242, 242, 242", "180, 180, 180"];
const LIGHT_TONES = ["17, 17, 17", "69, 69, 69", "100, 116, 139"];

function getTargetParticleCount(width: number): number {
  if (width < 640) return 28;
  if (width < 1024) return 54;
  return 92;
}

export const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId = 0;
    let isTabHidden = document.hidden;
    let time = 0;

    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;

    const createParticles = () => {
      const count = getTargetParticleCount(width);
      particles = Array.from({ length: count }, () => {
        const depth = 0.25 + Math.random() * 0.75;
        const floatDirection = Math.random() > 0.5 ? -1 : 1;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: (0.55 + Math.random() * 1.15) * (0.65 + depth * 0.5),
          depth,
          baseAlpha: (0.14 + Math.random() * 0.52) * (0.55 + depth * 0.45),
          vx: (0.04 + Math.random() * 0.08) * depth,
          vy: floatDirection * (0.03 + Math.random() * 0.07) * depth,
          twinkleSpeed: 0.4 + Math.random() * 1.1,
          twinklePhase: Math.random() * Math.PI * 2,
          toneIndex: Math.floor(Math.random() * DARK_TONES.length),
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        time += 0.016;
        currentOffsetX += (targetOffsetX - currentOffsetX) * 0.04;
        currentOffsetY += (targetOffsetY - currentOffsetY) * 0.04;
      }

      const lightMode = isLightRef.current;
      const palette = lightMode ? LIGHT_TONES : DARK_TONES;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(time * 0.5 + p.twinklePhase) * 0.03 * p.depth;

          if (p.x > width + 8) p.x = -8;
          if (p.x < -8) p.x = width + 8;
          if (p.y > height + 8) p.y = -8;
          if (p.y < -8) p.y = height + 8;
        }

        const twinkle = animate
          ? 0.65 + 0.35 * Math.sin(time * p.twinkleSpeed + p.twinklePhase)
          : 1;

        // Light mode: subtle charcoal-gray dots at 10%-20% opacity
        const alpha = lightMode
          ? Math.max(0.08, Math.min(0.2, (0.1 + p.depth * 0.1) * twinkle))
          : Math.max(0.05, Math.min(0.85, p.baseAlpha * twinkle));

        const drawX = p.x + currentOffsetX * p.depth;
        const drawY = p.y + currentOffsetY * p.depth;

        ctx.fillStyle = `rgba(${palette[p.toneIndex]}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!isTabHidden && !prefersReducedMotion) {
        drawFrame(true);
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handleVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (!isTabHidden && !prefersReducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isFinePointer || prefersReducedMotion) return;
      const nx = (e.clientX / width - 0.5) * -18;
      const ny = (e.clientY / height - 0.5) * -14;
      targetOffsetX = nx;
      targetOffsetY = ny;
    };

    resize();
    drawFrame(false);

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
