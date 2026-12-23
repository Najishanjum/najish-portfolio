import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  RotateCw,
  ExternalLink,
  Flame,
  Trophy,
  Code,
  AlertCircle,
  CalendarCheck2,
} from "lucide-react";
import {
  useGitHubContributions,
  ContributionDay,
} from "@/hooks/useGitHubContributions";
import { useTheme } from "@/context/ThemeContext";

const GITHUB_USERNAME = "Najishanjum";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

const WEEKDAYS = [
  { label: "", index: 0 },
  { label: "Mon", index: 1 },
  { label: "", index: 2 },
  { label: "Wed", index: 3 },
  { label: "", index: 4 },
  { label: "Fri", index: 5 },
  { label: "", index: 6 },
];

export const GitHubActivity: React.FC = () => {
  const { isLight } = useTheme();
  const { data, loading, error, sync } = useGitHubContributions();
  const [activeHover, setActiveHover] = useState<{
    day: ContributionDay;
    x: number;
    y: number;
  } | null>(null);

  // GitHub Emerald Green Heatmap Levels (Light & Dark aware)
  const getLevelStyle = (level: number) => {
    if (isLight) {
      switch (level) {
        case 1:
          return { background: "#9BE9A8", border: "#82DC93" };
        case 2:
          return { background: "#40C463", border: "#30A14E" };
        case 3:
          return { background: "#30A14E", border: "#216E39" };
        case 4:
          return { background: "#216E39", border: "#164F27" };
        default:
          return { background: "#EBEDF0", border: "#E5E5E5" };
      }
    }
    switch (level) {
      case 1:
        return { background: "#0E4429", border: "#155735" };
      case 2:
        return { background: "#006D32", border: "#05823E" };
      case 3:
        return { background: "#26A641", border: "#32BA4E" };
      case 4:
        return { background: "#39D353", border: "#56E56F" };
      default:
        return { background: "#161B22", border: "#21262D" };
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(`${dateStr}T00:00:00`);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const totalWeeks = data?.weeks.length || 53;

  return (
    <section
      id="github-matrix"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 text-white border-t border-white/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Marker */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-12 sm:mb-16">
          <span className="editorial-eyebrow">[ OPEN-SOURCE PULSE ]</span>
          <span className="font-mono text-xs text-[#A0A0A0] uppercase tracking-widest hidden sm:inline-block">
            LIVE GITHUB TELEMETRY
          </span>
        </div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 sm:mb-20"
        >
          <h2 className="editorial-section-title text-white">
            <span>Open source &amp;</span>
            <br />
            <span>
              daily code{" "}
              <span className="italic font-normal text-[#39D353]">
                contributions.
              </span>
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A0A0A0] max-w-xl font-sans">
            Consistent code commits across repositories, open-source initiatives, and live deployments.
          </p>
        </motion.div>

        {/* Streak & Contribution Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-[28px] bg-[#0B0D10]/90 border border-white/10 backdrop-blur-xl overflow-hidden shadow-[0_24px_60px_-18px_rgba(0,0,0,0.75)]"
        >
          {/* Dashboard Header */}
          <div className="p-6 sm:p-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0E1117]/90">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#050505] border border-white/10 flex items-center justify-center text-[#39D353]">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-white tracking-tight">
                  {data
                    ? `${data.totalCommits.toLocaleString()} contributions in the last year`
                    : "GitHub Contributions"}
                </h3>
                {data?.lastSync && (
                  <p className="font-mono text-xs text-[#A0A0A0] mt-0.5">
                    Synced: {data.lastSync}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-xs font-semibold text-white bg-[#050505] border border-white/15 hover:border-[#39D353] transition-colors"
              >
                <span>@{GITHUB_USERNAME}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#39D353]" />
              </a>
              <button
                type="button"
                onClick={sync}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs font-bold text-[#39D353] border border-[#39D353]/40 hover:bg-[#39D353]/10 transition-colors disabled:opacity-50"
              >
                <RotateCw
                  className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
                />
                <span>{loading ? "SYNCING..." : "SYNC"}</span>
              </button>
            </div>
          </div>

          {/* Heatmap & Streak Body */}
          <div className="p-6 sm:p-8 bg-[#0B0D10]/70">
            {error ? (
              <div className="py-10 text-center space-y-3">
                <AlertCircle className="w-8 h-8 text-[#39D353] mx-auto" />
                <p className="text-sm font-mono text-white">{error}</p>
                <button
                  type="button"
                  onClick={sync}
                  className="editorial-btn-secondary py-2 px-4 text-xs font-mono"
                >
                  RETRY SYNC
                </button>
              </div>
            ) : loading && !data ? (
              <div className="py-14 text-center space-y-4">
                <RotateCw className="w-8 h-8 text-[#39D353] animate-spin mx-auto" />
                <p className="font-mono text-xs uppercase tracking-widest text-[#A0A0A0] animate-pulse">
                  Syncing contribution streak matrix...
                </p>
              </div>
            ) : data ? (
              <div>
                <div className="overflow-x-auto pb-4">
                  <div className="min-w-[760px]">
                    {/* Aligned Month Labels Row */}
                    <div className="flex gap-2 mb-2.5">
                      <div className="w-8 shrink-0" aria-hidden="true" />
                      <div className="relative flex-1 h-4 font-mono text-[11px] text-[#A0A0A0]">
                        {data.months.map((m, idx) => (
                          <span
                            key={`${m.name}-${idx}`}
                            className="absolute top-0 whitespace-nowrap"
                            style={{
                              left: `${(m.index / totalWeeks) * 100}%`,
                            }}
                          >
                            {m.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Weekday Labels + 53-Column Contribution Matrix */}
                    <div className="flex gap-2">
                      <div className="w-8 shrink-0 flex flex-col justify-between font-mono text-[10px] text-[#A0A0A0] py-0.5">
                        {WEEKDAYS.map((w, i) => (
                          <div key={i} className="h-3 flex items-center">
                            {w.label}
                          </div>
                        ))}
                      </div>

                      <div
                        className="grid gap-1 flex-1"
                        style={{
                          gridTemplateColumns: `repeat(${totalWeeks}, minmax(0, 1fr))`,
                        }}
                      >
                        {data.weeks.map((week, wIdx) => (
                          <div key={wIdx} className="flex flex-col gap-1">
                            {week.map((day, dIdx) => {
                              const style = getLevelStyle(day.level);
                              return (
                                <div
                                  key={`${wIdx}-${dIdx}`}
                                  onMouseEnter={(e) => {
                                    const rect =
                                      e.currentTarget.getBoundingClientRect();
                                    setActiveHover({
                                      day,
                                      x: rect.left + rect.width / 2,
                                      y: rect.top,
                                    });
                                  }}
                                  onMouseLeave={() => setActiveHover(null)}
                                  className="w-full aspect-square max-w-[13px] rounded-[3px] border transition-transform duration-100 hover:scale-125 cursor-pointer"
                                  style={{
                                    background: style.background,
                                    borderColor: style.border,
                                  }}
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Tooltip */}
                {activeHover && (
                  <div
                    className={`fixed z-50 pointer-events-none transform -translate-x-1/2 -translate-y-full px-3 py-1.5 rounded-lg border font-mono text-xs shadow-xl ${
                      isLight
                        ? "border-[#E5E5E5] bg-white text-[#111111]"
                        : "border-white/15 bg-[#050505] text-white"
                    }`}
                    style={{
                      left: `${activeHover.x}px`,
                      top: `${activeHover.y - 8}px`,
                    }}
                  >
                    <span
                      className={`font-bold ${
                        isLight ? "text-[#216E39]" : "text-[#39D353]"
                      }`}
                    >
                      {activeHover.day.count} contributions
                    </span>{" "}
                    on {formatDate(activeHover.day.date)}
                  </div>
                )}

                {/* Streak Dashboard Cards + Legend */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full lg:w-auto">
                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#11141B] border border-white/10">
                      <div className="w-8 h-8 rounded-lg bg-[#050505] border border-white/10 flex items-center justify-center text-[#39D353]">
                        <Flame className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase text-[#A0A0A0]">
                          CURRENT STREAK
                        </div>
                        <div className="font-display text-lg text-white">
                          {data.currentStreak}{" "}
                          <span className="font-mono text-xs text-[#A0A0A0]">
                            DAYS
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#11141B] border border-white/10">
                      <div className="w-8 h-8 rounded-lg bg-[#050505] border border-white/10 flex items-center justify-center text-[#39D353]">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase text-[#A0A0A0]">
                          LONGEST STREAK
                        </div>
                        <div className="font-display text-lg text-white">
                          {data.longestStreak}{" "}
                          <span className="font-mono text-xs text-[#A0A0A0]">
                            DAYS
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#11141B] border border-white/10">
                      <div className="w-8 h-8 rounded-lg bg-[#050505] border border-white/10 flex items-center justify-center text-[#39D353]">
                        <CalendarCheck2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase text-[#A0A0A0]">
                          ACTIVE DAYS
                        </div>
                        <div className="font-display text-lg text-white">
                          {data.activeDays}{" "}
                          <span className="font-mono text-xs text-[#A0A0A0]">
                            / YR
                          </span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={GITHUB_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-[#11141B] border border-white/10 hover:border-[#39D353] transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#050505] border border-white/10 flex items-center justify-center text-white group-hover:text-[#39D353]">
                        <Code className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase text-[#A0A0A0] flex items-center gap-1">
                          PROFILE <ExternalLink className="w-2.5 h-2.5" />
                        </div>
                        <div className="font-mono text-xs text-white truncate">
                          @{GITHUB_USERNAME}
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Legend */}
                  <div className="flex items-center gap-2 font-mono text-xs text-[#A0A0A0] shrink-0">
                    <span>LESS</span>
                    <div className="flex gap-1 items-center">
                      {[0, 1, 2, 3, 4].map((l) => {
                        const s = getLevelStyle(l);
                        return (
                          <div
                            key={l}
                            className="w-3 h-3 rounded-[2px] border"
                            style={{
                              background: s.background,
                              borderColor: s.border,
                            }}
                          />
                        );
                      })}
                    </div>
                    <span>MORE</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
