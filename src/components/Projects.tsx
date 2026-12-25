import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, Play, ArrowLeft, ArrowRight, RotateCcw, RotateCw, BookOpen } from "lucide-react";
import mumbaiOnchainBg from "@/assets/mumbai-onchain-bg.jpg";
import separaBg from "@/assets/separa-bg.jpg";
import exvoriqBg from "@/assets/exvoriq-bg.jpg";
import onenationBg from "@/assets/onenation-bg.jpg";
import routinexBg from "@/assets/routinex-bg.jpg";
import holdmintBg from "@/assets/holdmint-bg.jpg";
import skyguardBg from "@/assets/skyguard-bg.jpg";
import ajinavaEdgeBg from "@/assets/ajinava-edge-bg.jpg";
import chandaCollectionBg from "@/assets/chandacollection-bg.jpg";
import nshaBg from "@/assets/nsha-bg.jpg";
import { useTheme } from "@/context/ThemeContext";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  videoUrl?: string;
  bgImage?: string;
  demoUrl?: string;
  githubUrl?: string;
  storyUrl?: string;
  featured?: boolean;
}

const projects: ProjectItem[] = [
  {
    id: "reposync",
    title: "RepoSync",
    category: "AI / DEVELOPER INTELLIGENCE",
    tagline: "AI-Powered GitHub Repository Intelligence & Architecture Blueprinting",
    description: "An automated developer-blueprint dashboard for analyzing public GitHub repositories with health scores, architecture diagrams, and security checks.",
    tags: ["React", "AI-Powered", "GitHub API", "TypeScript"],
    videoUrl: "/Reposync.mp4",
    demoUrl: "https://reposync-beryl.vercel.app",
    githubUrl: "https://github.com/Najishanjum",
  },
  {
    id: "nastack",
    title: "NAStack",
    category: "SYSTEMS / EDUCATION",
    tagline: "Developer Roadmap, Data Structures & Algorithms Tracker",
    description: "A comprehensive developer-centric learning platform built to help engineers master Data Structures, Algorithms, and Core CS with visual progression.",
    tags: ["React", "DSA", "Algorithms", "TypeScript"],
    videoUrl: "/Nastackdemo.mp4",
    demoUrl: "https://nastackmain.vercel.app/",
    githubUrl: "https://github.com/Najishanjum",
  },
  {
    id: "mumbai-onchain",
    title: "Mumbai Onchain",
    category: "LIVE · DEVCON 8 COMMUNITY PWA",
    tagline: "The app for Devcon 8 week in Mumbai",
    description:
      "The community app for Devcon 8 week in Mumbai, live for the whole week: 150+ events and side events, all 928 Devcon sessions synced every 30 minutes, a venue map with metro and local train, and QR passes to meet people. Installs from the browser.",
    tags: ["React", "TypeScript", "Supabase", "PWA", "MapLibre"],
    bgImage: mumbaiOnchainBg,
    demoUrl: "https://www.mumbaionchain.site/app",
    storyUrl: "https://nimsara.me/projects/mumbai-onchain",
    githubUrl: "https://github.com/Najishanjum/mumbai-onchain.git",
  },
  {
    id: "separa",
    title: "SEPARA",
    category: "WEB3 / AGENT SECURITY",
    tagline: "Your agent can think. You stay in control.",
    description:
      "Give autonomous agents the ability to propose payments while keeping private keys, spending policies, and independent human approvals completely isolated.",
    tags: ["ERC-4337", "ERC-7715", "Multichain EVM", "TypeScript"],
    bgImage: separaBg,
    demoUrl: "https://separa-jade.vercel.app/",
    githubUrl: "https://github.com/Najishanjum/SEPARA.git",
  },
  {
    id: "exvoriq",
    title: "EXVORIQ",
    category: "ARCHITECTURE / BRAND STUDIO",
    tagline: "We build spaces that make brands stand apart.",
    description:
      "From concept to construction, we create exhibition spaces that attract attention, communicate your brand, and leave lasting impressions.",
    tags: ["React", "TypeScript", "Tailwind CSS", "UI/UX Architecture"],
    bgImage: exvoriqBg,
    demoUrl: "https://exvoriq.vercel.app/",
    githubUrl: "https://github.com/Najishanjum/EXVORIQ.git",
  },
  {
    id: "holdmint",
    title: "HoldMint",
    category: "SOLANA DEVNET / NON-CUSTODIAL VAULT PROTOCOL",
    tagline: "YOUR MONEY. YOUR RULES. ZERO ACCIDENTS.",
    description:
      "Every incoming USDC payment is automatically divided into Spend, Tax, and Savings vaults at the source of payment. Tax funds are smart-contract protected and released only to your approved payee.",
    tags: ["Solana", "USDC", "Smart Contracts", "Non-Custodial", "React"],
    bgImage: holdmintBg,
    demoUrl: "https://holdmint.vercel.app/",
    githubUrl: "https://github.com/Najishanjum/Holdmint.git",
  },
  {
    id: "routinex",
    title: "RoutineX",
    category: "PRODUCTIVITY / SYSTEMS",
    tagline: "Plan Better. Stay Consistent.",
    description:
      "Productivity & routine management system helping users build daily habits, track tasks, and optimize routines.",
    tags: ["React", "TypeScript", "Habit Tracking", "UX Engineering"],
    bgImage: routinexBg,
    demoUrl: "https://routinex-six.vercel.app/",
    githubUrl: "https://github.com/Najishanjum/daily-routinex.git",
  },
  {
    id: "onenation",
    title: "One Nation One Service",
    category: "NATIONAL IMPACT / CIVIC TECH",
    tagline: "Unified Digital India Public & Citizen Services Portal",
    description:
      "A team innovation initiative unifying essential citizen resources, emergency assistance protocols, and civic grievance resolution.",
    tags: ["Civic Tech", "React", "Full Stack", "Public Infrastructure"],
    bgImage: onenationBg,
    demoUrl: "https://allinoneilm.netlify.app/",
    githubUrl: "https://github.com/Najishanjum",
  },
  {
    id: "skyguardai",
    title: "SKYGUARD AI",
    category: "SIH 2026 · MoES / IMD · PROBLEM SIH26073",
    tagline: "From Raw Weather Data to Trusted Weather Intelligence",
    description:
      "AI-powered real-time anomaly detection, multi-observation evidence verification, consensus-based self-healing, and meteorological trust scoring for Automatic Weather Stations (AWS).",
    tags: ["SIH 2026", "AI Anomaly Detection", "Meteorology", "React"],
    bgImage: skyguardBg,
    demoUrl: "https://skyguardai-six.vercel.app/",
    githubUrl: "https://github.com/Najishanjum/Skyguardai.git",
  },
  {
    id: "ajinava-edge",
    title: "Ajinava Edge",
    category: "WEB3 / AI COMMUNITY",
    tagline: "Building the Decentralized Edge for Neural Youth.",
    description:
      "A Web3 & AI-driven community empowering the next generation through mentorship, hackathons, and real-world builder projects.",
    tags: ["Web3", "AI Community", "React", "TypeScript"],
    bgImage: ajinavaEdgeBg,
    demoUrl: "https://ajinavaedgein.vercel.app/",
    githubUrl: "https://github.com/Najishanjum/ajinavaedgein",
  },
  {
    id: "chandacollection",
    title: "ChandaCollection",
    category: "CIVIC / COMMUNITY FINTECH",
    tagline: "Every Chanda. Clearly Recorded.",
    description:
      "A simple, fast, and mobile-first Chanda management system designed specifically for Masjids and community committees in India.",
    tags: ["TypeScript", "CSS", "JavaScript", "Mobile-First"],
    bgImage: chandaCollectionBg,
    demoUrl: "https://chandacollection.vercel.app/",
    githubUrl: "https://github.com/Najishanjum/Chandacollection.git",
  },
  {
    id: "nsha",
    title: "NSHA",
    category: "SOCIAL / YOUR SHARED SPACE",
    tagline: "Two people. One daily challenge. Every day becomes a memory.",
    description:
      "Turn your conversations, photos, and little moments into a shared timeline you'll keep forever.",
    tags: ["TypeScript", "CSS", "250+ Users", "Shared Timeline"],
    bgImage: nshaBg,
    demoUrl: "https://nsha-two.vercel.app/welcome",
    githubUrl: "https://github.com/Najishanjum/NSHA.git",
  },
];

export const Projects = () => {
  const { isLight } = useTheme();
  const [currentPairIndex, setCurrentPairIndex] = useState(0);
  const totalPairs = Math.ceil(projects.length / 2);

  const handlePrev = () => {
    if (currentPairIndex > 0) {
      setCurrentPairIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPairIndex < totalPairs - 1) {
      setCurrentPairIndex((prev) => prev + 1);
    }
  };

  const currentProjects = projects.slice(currentPairIndex * 2, currentPairIndex * 2 + 2);

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505] text-white border-t border-[#252830] relative overflow-hidden">
      {/* Background Subtle Ambience */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#246BFD]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Marker */}
        <div className="flex items-center justify-between pb-6 border-b border-[#252830] mb-12 sm:mb-16">
          <span className="editorial-eyebrow">[ 02 // SELECTED WORK ]</span>
          <span className="font-mono text-xs text-[#9A9CA3] uppercase tracking-widest hidden sm:inline-block">
            2 PROJECTS PER SLIDE
          </span>
        </div>

        {/* Section Headline & Navigation Controls Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="editorial-section-title text-white">
              <span>Turning bold ideas</span>
              <br />
              <span>into <span className="italic font-normal text-[#246BFD]">functional</span></span>{" "}
              <span className="text-[#246BFD]">products.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A4A7AF] max-w-lg font-sans">
              Shipped applications, AI intelligence tools, and Web3 infrastructure displayed in dual-project slides.
            </p>
          </motion.div>

          {/* Undo / Redo / Forward / Backward Navigation Buttons */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-wider text-[#9A9CA3] mr-2">
              PAIR <strong className="text-white">{String(currentPairIndex + 1).padStart(2, "0")}</strong> / {String(totalPairs).padStart(2, "0")}
            </span>

            {/* Undo / Prev Pair Button */}
            <button
              onClick={handlePrev}
              disabled={currentPairIndex === 0}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${
                currentPairIndex === 0
                  ? "border-[#252830]/40 text-[#9A9CA3]/30 cursor-not-allowed bg-[#0B0D10]/40"
                  : "border-[#252830] text-white bg-[#0B0D10] hover:border-[#246BFD] hover:bg-[#246BFD]/10 hover:text-[#4D8DFF]"
              }`}
              title="Previous Pair (Undo)"
              aria-label="Previous Pair"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">UNDO / PREV</span>
            </button>

            {/* Redo / Next Pair Button */}
            <button
              onClick={handleNext}
              disabled={currentPairIndex >= totalPairs - 1}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${
                currentPairIndex >= totalPairs - 1
                  ? "border-[#252830]/40 text-[#9A9CA3]/30 cursor-not-allowed bg-[#0B0D10]/40"
                  : "border-[#246BFD] text-white bg-[#246BFD] hover:bg-[#1D56D1] shadow-[0_0_20px_rgba(36,107,253,0.35)]"
              }`}
              title="Next Pair (Forward)"
              aria-label="Next Pair"
            >
              <span className="hidden sm:inline">NEXT / REDO</span>
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2-Project Combination Slide with Compact Boxes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPairIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {currentProjects.map((project, idx) => {
              const globalIndex = currentPairIndex * 2 + idx + 1;

              return (
                <motion.article
                  key={project.id}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="card-sheen rounded-2xl sm:rounded-3xl overflow-hidden border border-[#252830] bg-[#0B0D10]/95 hover:border-[#246BFD]/50 transition-colors duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col group"
                >
                  {/* Reduced Media Box */}
                  <div className="relative rounded-t-2xl sm:rounded-t-3xl overflow-hidden bg-[#050505] aspect-[16/10] border-b border-[#252830]">
                    {project.videoUrl ? (
                      <div className="relative w-full h-full">
                        <video
                          src={project.videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#050505]/80 backdrop-blur-md border border-[#252830] font-mono text-[9px] text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Play className="w-2.5 h-2.5 text-[#246BFD] fill-current" />
                          <span>PREVIEW</span>
                        </div>
                      </div>
                    ) : project.bgImage ? (
                      <img
                        src={project.bgImage}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div
                        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${
                          isLight
                            ? "bg-gradient-to-br from-[#F2F3F5] to-[#FAFAF8]"
                            : "bg-gradient-to-br from-[#12151B] to-[#050505]"
                        }`}
                      >
                        <span
                          className={`font-display text-5xl uppercase tracking-widest select-none ${
                            isLight ? "text-[#111111]/10" : "text-white/10"
                          }`}
                        >
                          {project.title.slice(0, 4)}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-[#246BFD] mt-2">
                          {project.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Reduced Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4D8DFF]">
                          [ {project.category} ]
                        </span>
                        <span className="font-mono text-xs text-[#9A9CA3]">
                          {String(globalIndex).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl text-white tracking-tight group-hover:text-[#4D8DFF] transition-colors">
                        {project.title}
                      </h3>

                      <p className="font-sans font-medium text-xs sm:text-sm text-[#F7F7F7] leading-snug">
                        {project.tagline}
                      </p>

                      <p className="text-xs text-[#A4A7AF] font-sans leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#252830]/60 space-y-3">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md border bg-[#12151B] border-[#252830] text-[#A4A7AF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-btn-primary text-xs py-2 px-3.5 group/btn"
                          >
                            <span>LIVE DEMO</span>
                            <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </a>
                        )}

                        {project.storyUrl && (
                          <a
                            href={project.storyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider py-2 px-3.5 rounded-full border bg-transparent text-white border-[#252830] hover:border-[#246BFD] hover:text-[#4D8DFF] transition-all group/story"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-[#246BFD]" />
                            <span>READ THE STORY</span>
                            <ArrowUpRight className="w-3 h-3 group-hover/story:translate-x-0.5 group-hover/story:-translate-y-0.5 transition-transform" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider py-2 px-3.5 rounded-full border bg-transparent text-white border-[#252830] hover:border-[#246BFD] hover:text-[#4D8DFF] transition-all"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>CODE</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Pair Quick Selector Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalPairs }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPairIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentPairIndex === i ? "w-8 bg-[#246BFD]" : "w-2 bg-[#252830] hover:bg-[#9A9CA3]"
              }`}
              aria-label={`Jump to Pair ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
