import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Clock,
  CalendarDays,
  Timer,
  CloudSun,
  RefreshCw,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

gsap.registerPlugin(ScrollTrigger);

const PORTFOLIO_LAST_UPDATED = new Date(2026, 11, 11); // Dec 11, 2026 -> 1 day ago

function getLastUpdatedText() {
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const updatedMidnight = new Date(
    PORTFOLIO_LAST_UPDATED.getFullYear(),
    PORTFOLIO_LAST_UPDATED.getMonth(),
    PORTFOLIO_LAST_UPDATED.getDate()
  );
  const diffDays = Math.round(
    (todayMidnight.getTime() - updatedMidnight.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays <= 0) return "today";
  if (diffDays === 1) return "1 day ago";
  return `${diffDays}d ago`;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

interface HeroProps {
  onReplayIntro?: () => void;
  isReady?: boolean;
}

export const Hero = ({ isReady = true }: HeroProps) => {
  const [now, setNow] = useState(new Date());
  const [seconds, setSeconds] = useState(0);
  const [weather, setWeather] = useState<{
    temp: number;
    condition: string;
    icon: string;
  } | null>(null);
  const [locationName, setLocationName] = useState("");

  const sectionRef = useRef<HTMLElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineLine1Ref = useRef<HTMLSpanElement>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const telemetryRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const hackathonsCountRef = useRef<HTMLSpanElement>(null);
  const projectsCountRef = useRef<HTMLSpanElement>(null);
  const commitsCountRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const { data, error } = await supabase.functions.invoke("weather", {
            body: { lat: latitude, lon: longitude },
          });
          if (error || !data || typeof data.temp !== "number") return;
          setWeather({
            temp: data.temp,
            condition: data.condition,
            icon: data.icon,
          });
          setLocationName(data.name);
        } catch {
          // silent fallback
        }
      },
      () => {
        // denied
      }
    );
  }, []);

  // GSAP Foreground Entrance & ScrollTrigger Animation
  useEffect(() => {
    if (!isReady) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const revealTargets = [
        labelRef.current,
        headlineLine1Ref.current,
        headlineLine2Ref.current,
        supportRef.current,
        ctasRef.current,
        telemetryRef.current,
        metricsRef.current,
      ];

      if (prefersReducedMotion) {
        gsap.set(revealTargets, { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.35
      )
        .fromTo(
          headlineLine1Ref.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.85 },
          0.45
        )
        .fromTo(
          headlineLine2Ref.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.85 },
          0.56
        )
        .fromTo(
          supportRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.68
        )
        .fromTo(
          ctasRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.78
        )
        .fromTo(
          telemetryRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.85
        )
        .fromTo(
          metricsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.92
        );

      // Count-up metrics animation synced with Hero reveal
      const counterHack = { val: 0 };
      const counterProj = { val: 0 };
      const counterComm = { val: 0 };

      tl.to(
        counterHack,
        {
          val: 35,
          duration: 1.35,
          ease: "power2.out",
          onUpdate: () => {
            if (hackathonsCountRef.current) {
              hackathonsCountRef.current.textContent = `${Math.round(
                counterHack.val
              )}+`;
            }
          },
        },
        0.95
      )
        .to(
          counterProj,
          {
            val: 40,
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => {
              if (projectsCountRef.current) {
                projectsCountRef.current.textContent = `${Math.round(
                  counterProj.val
                )}+`;
              }
            },
          },
          0.98
        )
        .to(
          counterComm,
          {
            val: 1.2,
            duration: 1.45,
            ease: "power2.out",
            onUpdate: () => {
              if (commitsCountRef.current) {
                commitsCountRef.current.textContent = `${counterComm.val.toFixed(
                  1
                )}K+`;
              }
            },
          },
          1.0
        );

      // Subtle scroll fade/lift on hero foreground as next section enters
      if (sectionRef.current && contentWrapRef.current) {
        gsap.to(contentWrapRef.current, {
          y: -36,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isReady]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const timeSpentText = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;

  return (
    <section
      ref={sectionRef}
      aria-label="Hero Section"
      className="relative min-h-screen w-full text-white overflow-hidden flex flex-col justify-between pt-28 pb-10 sm:pt-32 sm:pb-14"
    >
      {/* Technical Top Corner Metadata */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between font-mono text-[11px] text-[#A0A0A0]/70 tracking-wider select-none">
        <span>+ 19.0760° N, 72.8777° E</span>
        <span className="hidden sm:inline">[ NAJISH ANJUM // 2026 ]</span>
      </div>

      {/* Main Foreground Hero Content */}
      <div
        ref={contentWrapRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-10 sm:py-14 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left & Center Focal Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Top Label */}
            <div ref={labelRef} className="opacity-0 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#A0A0A0]/60" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#A0A0A0]">
                DIGITAL CREATOR / DEVELOPER
              </span>
            </div>

            {/* Main Hero Headline */}
            <h1
              className="font-grotesk font-bold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.75rem,7.2vw,6.25rem)] text-white select-none"
              style={{
                textShadow:
                  "0 4px 28px rgba(5, 5, 5, 0.92), 0 1px 12px rgba(5, 5, 5, 0.85)",
              }}
            >
              <span ref={headlineLine1Ref} className="block opacity-0">
                BUILDING
              </span>
              <span
                ref={headlineLine2Ref}
                className="block opacity-0 text-[#F2F2F2]"
                style={{
                  textShadow: "0 10px 40px rgba(0, 0, 0, 0.7)",
                }}
              >
                WHAT&apos;S NEXT.
              </span>
            </h1>

            {/* Supporting Role Line & Intro */}
            <div ref={supportRef} className="opacity-0 space-y-3 max-w-xl">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#A0A0A0]">
                AI/ML Developer · Full-Stack Developer · Web3 Builder
              </p>

              <p className="font-inter text-base sm:text-lg text-[#F2F2F2]/90 leading-relaxed font-normal">
                I build intelligent products, explore emerging technologies, and turn ideas into real-world applications.
              </p>
            </div>

            {/* Functional Monochrome CTA Buttons */}
            <div
              ref={ctasRef}
              className="opacity-0 flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#050505] px-7 py-3.5 font-grotesk font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-[#F2F2F2] hover:-translate-y-0.5 shadow-[0_12px_35px_-10px_rgba(255,255,255,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#383838] bg-[#111111]/80 backdrop-blur-md text-[#F2F2F2] px-7 py-3.5 font-grotesk font-medium text-sm tracking-wide transition-all duration-300 hover:border-white hover:bg-[#1A1A1A] hover:text-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4 text-[#A0A0A0] transition-transform duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="/resume/Najish_Anjum_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#A0A0A0] hover:text-white transition-colors underline underline-offset-4 decoration-[#383838] hover:decoration-white"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Subtle Monochrome Telemetry Card */}
          <div
            ref={telemetryRef}
            className="opacity-0 lg:col-span-4 flex flex-col gap-3"
          >
            <div className="card-sheen p-5 rounded-2xl bg-[#080808]/85 border border-[#1A1A1A] backdrop-blur-md shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] hover:border-white/25 transition-colors duration-300">
              <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2F2F2] flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                  </span>
                  LIVE TELEMETRY
                </span>
                <span className="font-mono text-[11px] text-[#A0A0A0]">
                  IN · IST
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3.5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#F2F2F2]">
                  <Clock className="w-3.5 h-3.5 text-[#A0A0A0]" />
                  <span>{formatTime(now)}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#F2F2F2]">
                  <CalendarDays className="w-3.5 h-3.5 text-[#A0A0A0]" />
                  <span>{formatDate(now)}</span>
                </div>
                {weather && (
                  <div className="flex items-center gap-2 text-xs font-mono text-[#F2F2F2] col-span-2">
                    <CloudSun className="w-3.5 h-3.5 text-[#A0A0A0]" />
                    <span>
                      {weather.temp}°C {weather.condition}
                      {locationName ? ` · ${locationName}` : ""}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs font-mono text-[#A0A0A0]">
                  <Timer className="w-3.5 h-3.5 text-[#A0A0A0]" />
                  <span>{timeSpentText} session</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#A0A0A0]">
                  <RefreshCw className="w-3.5 h-3.5 text-[#A0A0A0]" />
                  <span>Upd: {getLastUpdatedText()}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#080808]/75 border border-[#1A1A1A] font-mono text-[11px] text-[#A0A0A0]">
              <span className="text-[#F2F2F2]">NAJISH ANJUM</span>
              <span>STELLAR INDIA AMBASSADOR</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Monochrome Metrics Strip */}
      <div
        ref={metricsRef}
        className="opacity-0 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 border-t border-[#1A1A1A]"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="border-l border-[#383838] pl-4 hover:border-white transition-colors duration-300">
            <div className="font-grotesk font-bold text-2xl sm:text-3xl text-white tracking-tight">
              <span ref={hackathonsCountRef}>35+</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A0] mt-0.5">
              Hackathons &amp; Sprints
            </div>
          </div>

          <div className="border-l border-[#383838] pl-4 hover:border-white transition-colors duration-300">
            <div className="font-grotesk font-bold text-2xl sm:text-3xl text-white tracking-tight">
              <span ref={projectsCountRef}>40+</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A0] mt-0.5">
              Shipped Projects
            </div>
          </div>

          <div className="border-l border-[#383838] pl-4 hover:border-white transition-colors duration-300">
            <div className="font-grotesk font-bold text-2xl sm:text-3xl text-white tracking-tight">
              <span ref={commitsCountRef}>1.2K+</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A0] mt-0.5">
              Open-Source Commits
            </div>
          </div>

          <div className="border-l border-[#383838] pl-4">
            <div className="font-grotesk font-bold text-2xl sm:text-3xl text-white tracking-tight">
              TEAM ILM
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A0] mt-0.5">
              Founder &amp; Lead
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
