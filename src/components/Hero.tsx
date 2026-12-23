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
import { useTheme } from "@/context/ThemeContext";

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
  const { isLight } = useTheme();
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
      className={`relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-28 pb-10 sm:pt-32 sm:pb-14 ${
        isLight ? "text-[#111111]" : "text-white"
      }`}
    >
      {/* Technical Top Corner Metadata */}
      <div
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between font-mono text-[11px] tracking-wider select-none ${
          isLight ? "text-[#777777]" : "text-[#A0A0A0]/70"
        }`}
      >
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
              <span
                className={`h-[1px] w-7 ${
                  isLight ? "bg-[#2563EB]/70" : "bg-[#A0A0A0]/60"
                }`}
              />
              <span
                className={`font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] ${
                  isLight ? "text-[#454545]" : "text-[#A0A0A0]"
                }`}
              >
                DIGITAL CREATOR / DEVELOPER
              </span>
            </div>

            {/* Main Hero Headline */}
            <h1
              className={`uppercase select-none ${
                isLight
                  ? "font-poster tracking-[0.015em] leading-[0.94] text-[clamp(3.1rem,7.8vw,6.65rem)] text-[#111111]"
                  : "font-grotesk font-bold tracking-[-0.035em] leading-[0.95] text-[clamp(2.75rem,7.2vw,6.25rem)] text-white"
              }`}
              style={
                isLight
                  ? undefined
                  : {
                      textShadow:
                        "0 4px 28px rgba(5, 5, 5, 0.92), 0 1px 12px rgba(5, 5, 5, 0.85)",
                    }
              }
            >
              <span ref={headlineLine1Ref} className="block opacity-0">
                BUILDING
              </span>
              <span
                ref={headlineLine2Ref}
                className={`block opacity-0 ${
                  isLight ? "text-[#111111]" : "text-[#F2F2F2]"
                }`}
                style={
                  isLight
                    ? undefined
                    : {
                        textShadow: "0 10px 40px rgba(0, 0, 0, 0.7)",
                      }
                }
              >
                WHAT&apos;S{" "}
                <span className={isLight ? "text-[#2563EB]" : ""}>NEXT.</span>
              </span>
            </h1>

            {/* Supporting Role Line & Intro */}
            <div ref={supportRef} className="opacity-0 space-y-3 max-w-xl">
              <p
                className={`font-mono text-xs sm:text-sm uppercase tracking-[0.14em] ${
                  isLight ? "text-[#454545]" : "text-[#A0A0A0]"
                }`}
              >
                AI/ML Developer · Full-Stack Developer · Web3 Builder
              </p>

              <p
                className={`font-inter text-base sm:text-lg leading-relaxed font-normal ${
                  isLight ? "text-[#454545]" : "text-[#F2F2F2]/90"
                }`}
              >
                I build intelligent products, explore emerging technologies, and turn ideas into real-world applications.
              </p>
            </div>

            {/* Functional CTA Buttons */}
            <div
              ref={ctasRef}
              className="opacity-0 flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2"
            >
              <a
                href="#projects"
                className={`light-dark-pill group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-grotesk font-semibold text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isLight
                    ? "bg-[#111111] text-white hover:bg-[#2563EB] shadow-[0_14px_30px_-10px_rgba(17,17,17,0.28)] focus-visible:ring-[#2563EB] focus-visible:ring-offset-[#FAFAF8]"
                    : "bg-white text-[#050505] hover:bg-[#F2F2F2] shadow-[0_12px_35px_-10px_rgba(255,255,255,0.28)] focus-visible:ring-white focus-visible:ring-offset-[#050505]"
                }`}
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className={`group inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 font-grotesk font-medium text-sm tracking-wide transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isLight
                    ? "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] shadow-[0_6px_20px_-10px_rgba(17,17,17,0.1)] focus-visible:ring-[#2563EB] focus-visible:ring-offset-[#FAFAF8]"
                    : "border-[#383838] bg-[#111111]/80 backdrop-blur-md text-[#F2F2F2] hover:border-white hover:bg-[#1A1A1A] hover:text-white focus-visible:ring-white focus-visible:ring-offset-[#050505]"
                }`}
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight
                  className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isLight
                      ? "text-[#777777] group-hover:text-[#2563EB]"
                      : "text-[#A0A0A0] group-hover:text-white"
                  }`}
                />
              </a>

              <a
                href="/resume/Najish_Anjum_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isLight
                    ? "text-[#454545] hover:text-[#111111]"
                    : "text-[#A0A0A0] hover:text-white"
                }`}
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span
                  aria-hidden="true"
                  className={`absolute left-3 right-3 bottom-1 h-[1.5px] origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300 ${
                    isLight ? "bg-[#2563EB]" : "bg-white"
                  }`}
                />
              </a>
            </div>
          </div>

          {/* Right Column: Live Telemetry Card */}
          <div
            ref={telemetryRef}
            className="opacity-0 lg:col-span-4 flex flex-col gap-3"
          >
            <div
              className={`card-sheen p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${
                isLight
                  ? "bg-white border-[#E5E5E5] shadow-[0_14px_38px_-16px_rgba(17,17,17,0.09)] hover:border-[#2563EB]/40"
                  : "bg-[#080808]/85 border-[#1A1A1A] backdrop-blur-md shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] hover:border-white/25"
              }`}
            >
              <div
                className={`flex items-center justify-between pb-3 border-b ${
                  isLight ? "border-[#E5E5E5]" : "border-[#1A1A1A]"
                }`}
              >
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.2em] flex items-center gap-2 ${
                    isLight ? "text-[#111111]" : "text-[#F2F2F2]"
                  }`}
                >
                  <span className="relative flex h-2 w-2">
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${
                        isLight ? "bg-[#2563EB]" : "bg-white"
                      }`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        isLight ? "bg-[#2563EB]" : "bg-white"
                      }`}
                    />
                  </span>
                  LIVE TELEMETRY
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    isLight ? "text-[#777777]" : "text-[#A0A0A0]"
                  }`}
                >
                  IN · IST
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3.5">
                <div
                  className={`flex items-center gap-2 text-xs font-mono ${
                    isLight ? "text-[#111111]" : "text-[#F2F2F2]"
                  }`}
                >
                  <Clock
                    className={`w-3.5 h-3.5 ${
                      isLight ? "text-[#2563EB]" : "text-[#A0A0A0]"
                    }`}
                  />
                  <span>{formatTime(now)}</span>
                </div>
                <div
                  className={`flex items-center gap-2 text-xs font-mono ${
                    isLight ? "text-[#111111]" : "text-[#F2F2F2]"
                  }`}
                >
                  <CalendarDays
                    className={`w-3.5 h-3.5 ${
                      isLight ? "text-[#2563EB]" : "text-[#A0A0A0]"
                    }`}
                  />
                  <span>{formatDate(now)}</span>
                </div>
                {weather && (
                  <div
                    className={`flex items-center gap-2 text-xs font-mono col-span-2 ${
                      isLight ? "text-[#111111]" : "text-[#F2F2F2]"
                    }`}
                  >
                    <CloudSun
                      className={`w-3.5 h-3.5 ${
                        isLight ? "text-[#2563EB]" : "text-[#A0A0A0]"
                      }`}
                    />
                    <span>
                      {weather.temp}°C {weather.condition}
                      {locationName ? ` · ${locationName}` : ""}
                    </span>
                  </div>
                )}
                <div
                  className={`flex items-center gap-2 text-xs font-mono ${
                    isLight ? "text-[#454545]" : "text-[#A0A0A0]"
                  }`}
                >
                  <Timer
                    className={`w-3.5 h-3.5 ${
                      isLight ? "text-[#777777]" : "text-[#A0A0A0]"
                    }`}
                  />
                  <span>{timeSpentText} session</span>
                </div>
                <div
                  className={`flex items-center gap-2 text-xs font-mono ${
                    isLight ? "text-[#454545]" : "text-[#A0A0A0]"
                  }`}
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      isLight ? "text-[#777777]" : "text-[#A0A0A0]"
                    }`}
                  />
                  <span>Upd: {getLastUpdatedText()}</span>
                </div>
              </div>
            </div>

            <div
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl border font-mono text-[11px] ${
                isLight
                  ? "bg-white border-[#E5E5E5] text-[#454545] shadow-[0_6px_18px_-10px_rgba(17,17,17,0.06)]"
                  : "bg-[#080808]/75 border-[#1A1A1A] text-[#A0A0A0]"
              }`}
            >
              <span className={isLight ? "text-[#111111] font-semibold" : "text-[#F2F2F2]"}>
                NAJISH ANJUM
              </span>
              <span>STELLAR INDIA AMBASSADOR</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Metrics Strip */}
      <div
        ref={metricsRef}
        className={`opacity-0 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 border-t ${
          isLight ? "border-[#E5E5E5]" : "border-[#1A1A1A]"
        }`}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div
            className={`border-l pl-4 transition-colors duration-300 ${
              isLight
                ? "border-[#E5E5E5] hover:border-[#2563EB]"
                : "border-[#383838] hover:border-white"
            }`}
          >
            <div
              className={`font-grotesk font-bold text-2xl sm:text-3xl tracking-tight ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              <span ref={hackathonsCountRef}>35+</span>
            </div>
            <div
              className={`font-mono text-[11px] uppercase tracking-wider mt-0.5 ${
                isLight ? "text-[#777777]" : "text-[#A0A0A0]"
              }`}
            >
              Hackathons &amp; Sprints
            </div>
          </div>

          <div
            className={`border-l pl-4 transition-colors duration-300 ${
              isLight
                ? "border-[#E5E5E5] hover:border-[#2563EB]"
                : "border-[#383838] hover:border-white"
            }`}
          >
            <div
              className={`font-grotesk font-bold text-2xl sm:text-3xl tracking-tight ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              <span ref={projectsCountRef}>40+</span>
            </div>
            <div
              className={`font-mono text-[11px] uppercase tracking-wider mt-0.5 ${
                isLight ? "text-[#777777]" : "text-[#A0A0A0]"
              }`}
            >
              Shipped Projects
            </div>
          </div>

          <div
            className={`border-l pl-4 transition-colors duration-300 ${
              isLight
                ? "border-[#E5E5E5] hover:border-[#2563EB]"
                : "border-[#383838] hover:border-white"
            }`}
          >
            <div
              className={`font-grotesk font-bold text-2xl sm:text-3xl tracking-tight ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              <span ref={commitsCountRef}>1.2K+</span>
            </div>
            <div
              className={`font-mono text-[11px] uppercase tracking-wider mt-0.5 ${
                isLight ? "text-[#777777]" : "text-[#A0A0A0]"
              }`}
            >
              Open-Source Commits
            </div>
          </div>

          <div
            className={`border-l pl-4 transition-colors duration-300 ${
              isLight
                ? "border-[#E5E5E5] hover:border-[#2563EB]"
                : "border-[#383838] hover:border-white"
            }`}
          >
            <div
              className={`font-grotesk font-bold text-2xl sm:text-3xl tracking-tight ${
                isLight ? "text-[#111111]" : "text-white"
              }`}
            >
              TEAM ILM
            </div>
            <div
              className={`font-mono text-[11px] uppercase tracking-wider mt-0.5 ${
                isLight ? "text-[#777777]" : "text-[#A0A0A0]"
              }`}
            >
              Founder &amp; Lead
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
